use diffenator3::reporters::Api as ReportApi;
use diffenator3_lib::structs::Api;

use typescript_type_def::{write_definition_file, DefinitionFileOptions};

fn main() {
    let ts_module = {
        let mut buf = Vec::new();
        let options = DefinitionFileOptions {
            root_namespace: None,
            ..DefinitionFileOptions::default()
        };
        write_definition_file::<_, (ReportApi, Api)>(&mut buf, options).unwrap();
        String::from_utf8(buf).unwrap()
    };
    std::fs::write("www/ts/api.d.ts", ts_module).unwrap();

    // Rebuild the Typescript
    let npm = if cfg!(windows) { "npm.cmd" } else { "npm" };
    let install_status = std::process::Command::new(npm)
        .args(["install"])
        .current_dir("www")
        .status()
        .unwrap();
    assert!(install_status.success(), "npm install failed");
    let build_status = std::process::Command::new(npm)
        .args(["run", "build"])
        .current_dir("www")
        .status()
        .unwrap();
    assert!(build_status.success(), "npm run build failed");
}
