import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerTools } from "./tools/index.js";
import { getApiVersion } from "./config/apiVersion.js";
import { VERSION } from "./version.js";

// Create server instance.
export const server = new McpServer({
    name: "flutterwave",
    version: VERSION,
});

// One API version per process. v3 tools and prompts load only in v3 mode.
export async function startServer() {
    await registerTools();
    if (getApiVersion() === 'v3') {
        const { registerPrompts } = await import("./prompts/index.js");
        registerPrompts();
    }
}

export default server;
