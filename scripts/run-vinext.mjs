import { spawn } from "node:child_process";

const command = process.argv[2] ?? "dev";
const runner = process.platform === "win32" ? "npx.cmd" : "npx";

process.env.WRANGLER_LOG_PATH = ".wrangler/wrangler.log";

const child = spawn(runner, ["vinext", command], {
  env: process.env,
  shell: process.platform === "win32",
  stdio: "inherit",
});

child.on("exit", (code) => {
  process.exit(code ?? 1);
});
