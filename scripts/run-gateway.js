const path = require("node:path");
const { spawn } = require("node:child_process");

const port = process.env.PORT || "3000";
const extraArgs = process.argv.slice(2);
const isWindows = process.platform === "win32";

if (!process.env.OPENCLAW_CONFIG_PATH) {
  process.env.OPENCLAW_CONFIG_PATH = path.join(process.cwd(), "openclaw.json");
}

const command = isWindows ? process.env.ComSpec || "cmd.exe" : "npx";
const args = isWindows
  ? ["/d", "/s", "/c", "npx", "openclaw", "gateway", "run", "--port", port, ...extraArgs]
  : ["openclaw", "gateway", "run", "--port", port, ...extraArgs];

const child = spawn(command, args, {
  stdio: "inherit",
  env: process.env,
});

child.on("error", (error) => {
  console.error("Failed to start OpenClaw gateway:", error.message);
  process.exit(1);
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
