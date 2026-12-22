use std::sync::Mutex;

use rusqlite::{params, Connection, OptionalExtension};
use tauri::Manager;

const DB_FILE: &str = "koe.db";

struct Db(Mutex<Connection>);

fn init(conn: &Connection) -> rusqlite::Result<()> {
    conn.execute_batch(
        "PRAGMA journal_mode = WAL;
         PRAGMA foreign_keys = ON;
         CREATE TABLE IF NOT EXISTS profile (
             id INTEGER PRIMARY KEY CHECK (id = 1),
             display_name TEXT NOT NULL,
             created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
             updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
         );",
    )
}

fn read_name(conn: &Connection) -> rusqlite::Result<Option<String>> {
    conn.query_row("SELECT display_name FROM profile WHERE id = 1", [], |row| row.get(0))
        .optional()
}

fn write_name(conn: &Connection, name: &str) -> rusqlite::Result<()> {
    conn.execute(
        "INSERT INTO profile (id, display_name) VALUES (1, ?1)
         ON CONFLICT(id) DO UPDATE SET
             display_name = excluded.display_name,
             updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')",
        params![name],
    )
    .map(drop)
}

fn validate(name: &str) -> Result<&str, String> {
    let trimmed = name.trim();
    if trimmed.is_empty() {
        return Err("display name cannot be empty".into());
    }
    if trimmed.chars().count() > 32 {
        return Err("display name is too long".into());
    }
    Ok(trimmed)
}

fn open(app: &tauri::AppHandle) -> Result<Connection, Box<dyn std::error::Error>> {
    let dir = app.path().app_data_dir()?;
    std::fs::create_dir_all(&dir)?;
    let conn = Connection::open(dir.join(DB_FILE))?;
    init(&conn)?;
    Ok(conn)
}

#[tauri::command]
fn get_display_name(db: tauri::State<Db>) -> Result<Option<String>, String> {
    let conn = db.0.lock().map_err(|_| "database lock poisoned")?;
    read_name(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
fn set_display_name(db: tauri::State<Db>, name: String) -> Result<String, String> {
    let trimmed = validate(&name)?.to_string();
    let conn = db.0.lock().map_err(|_| "database lock poisoned")?;
    write_name(&conn, &trimmed).map_err(|e| e.to_string())?;
    Ok(trimmed)
}

#[tauri::command]
fn clear_display_name(db: tauri::State<Db>) -> Result<(), String> {
    let conn = db.0.lock().map_err(|_| "database lock poisoned")?;
    conn.execute("DELETE FROM profile WHERE id = 1", [])
        .map_err(|e| e.to_string())?;
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let conn = open(app.handle())?;
            app.manage(Db(Mutex::new(conn)));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_display_name,
            set_display_name,
            clear_display_name
        ])
        .run(tauri::generate_context!())
        .expect("error while running Koe");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn profile_roundtrip() {
        let conn = Connection::open_in_memory().unwrap();
        init(&conn).unwrap();
        assert_eq!(read_name(&conn).unwrap(), None);
        write_name(&conn, "killywilly").unwrap();
        assert_eq!(read_name(&conn).unwrap(), Some("killywilly".to_string()));
        write_name(&conn, "koe").unwrap();
        assert_eq!(read_name(&conn).unwrap(), Some("koe".to_string()));
        assert!(validate("  ").is_err());
        assert!(validate(&"x".repeat(33)).is_err());
        assert_eq!(validate("  killywilly ").unwrap(), "killywilly");
        conn.execute("DELETE FROM profile WHERE id = 1", []).unwrap();
        assert_eq!(read_name(&conn).unwrap(), None);
    }
}
