use std::sync::Mutex;

use rusqlite::{params, Connection};
use tauri::Manager;

const DB_FILE: &str = "koe.db";

const SCHEMA: &str = "PRAGMA journal_mode = WAL;
     PRAGMA foreign_keys = ON;
     CREATE TABLE IF NOT EXISTS profile (
         id INTEGER PRIMARY KEY CHECK (id = 1),
         display_name TEXT NOT NULL,
         created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
         updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
     );";

struct Db(Mutex<Connection>);

type BoxError = Box<dyn std::error::Error>;

fn open(app: &tauri::AppHandle) -> Result<Connection, BoxError> {
    let dir = app.path().app_data_dir()?;
    std::fs::create_dir_all(&dir)?;
    let conn = Connection::open(dir.join(DB_FILE))?;
    conn.execute_batch(SCHEMA)?;
    Ok(conn)
}

#[tauri::command]
fn get_display_name(db: tauri::State<'_, Db>) -> Result<Option<String>, String> {
    let conn = db.0.lock().map_err(|_| "database lock poisoned".to_string())?;
    let mut stmt = conn
        .prepare("SELECT display_name FROM profile WHERE id = 1")
        .map_err(|e| e.to_string())?;
    let mut rows = stmt.query([]).map_err(|e| e.to_string())?;
    match rows.next().map_err(|e| e.to_string())? {
        Some(row) => Ok(Some(row.get::<_, String>(0).map_err(|e| e.to_string())?)),
        None => Ok(None),
    }
}

#[tauri::command]
fn set_display_name(db: tauri::State<'_, Db>, name: String) -> Result<String, String> {
    let trimmed = name.trim();
    if trimmed.is_empty() {
        return Err("display name cannot be empty".to_string());
    }
    if trimmed.chars().count() > 32 {
        return Err("display name is too long".to_string());
    }
    let conn = db.0.lock().map_err(|_| "database lock poisoned".to_string())?;
    conn.execute(
        "INSERT INTO profile (id, display_name) VALUES (1, ?1)
         ON CONFLICT(id) DO UPDATE SET
             display_name = excluded.display_name,
             updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')",
        params![trimmed],
    )
    .map_err(|e| e.to_string())?;
    Ok(trimmed.to_string())
}

#[tauri::command]
fn clear_display_name(db: tauri::State<'_, Db>) -> Result<(), String> {
    let conn = db.0.lock().map_err(|_| "database lock poisoned".to_string())?;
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

    fn get(conn: &Connection) -> Option<String> {
        conn.query_row("SELECT display_name FROM profile WHERE id = 1", [], |row| row.get(0))
            .ok()
    }

    fn set(conn: &Connection, name: &str) {
        conn.execute(
            "INSERT INTO profile (id, display_name) VALUES (1, ?1)
             ON CONFLICT(id) DO UPDATE SET
                 display_name = excluded.display_name,
                 updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')",
            params![name],
        )
        .unwrap();
    }

    #[test]
    fn profile_roundtrip() {
        let conn = Connection::open_in_memory().unwrap();
        conn.execute_batch(SCHEMA).unwrap();
        assert_eq!(get(&conn), None);
        set(&conn, "killywilly");
        assert_eq!(get(&conn), Some("killywilly".to_string()));
        set(&conn, "koe");
        assert_eq!(get(&conn), Some("koe".to_string()));
        conn.execute("DELETE FROM profile WHERE id = 1", []).unwrap();
        assert_eq!(get(&conn), None);
    }
}
