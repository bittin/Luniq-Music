// Koe's Tauri entry point. Login page only so far — no commands are exposed yet.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running Koe");
}
