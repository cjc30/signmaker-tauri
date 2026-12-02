import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const repo = "https://github.com/XtraLqrge/SignMaker.git";
const branch = "main";

const root = process.cwd();
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "tauri-source-"));

try {
  console.log("Fetching latest source from GitHub...");

  execFileSync("git", [
    "clone",
    "--depth", "1",
    "--branch", branch,
    repo,
    temp
  ], { stdio: "inherit" });

  const source = path.join(temp, "public");
  const destination = path.join(root, "src");

  if (!fs.existsSync(source)) {
    throw new Error("GitHub repository does not contain a public directory");
  }

  fs.rmSync(destination, { recursive: true, force: true });
  fs.cpSync(source, destination, { recursive: true });

  console.log("Source successfully updated!");
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}