import { createRequire } from "node:module";

// Single source of truth for the server version: package.json.
// Resolved relative to this file, so it works from src/ (tests) and build/ (published package).
const require = createRequire(import.meta.url);
const pkg = require("../package.json") as { version: string };

export const VERSION: string = pkg.version;
export const USER_AGENT = `flutterwave-mcp/${VERSION}`;
