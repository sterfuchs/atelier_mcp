import { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';

// temporary smoke-test. this only exists to prove the
// server boots, connects, and can register+serve a tool end to end.
export function registerTools(server: McpServer): void {
    server.registerTool(
        'ping',
        {
            title: 'Ping',
            description: 'Smoke-test tool: echoes back a message. Remove once real tools land.',
            inputSchema: z.object({ message: z.string() }),
            outputSchema: z.object({ echoed: z.string() }),
        },
        async ({ message }) => {
            const output = { echoed: message };
            return {
                content: [{ type: 'text', text: JSON.stringify(output) }],
                structuredContent: output,
            };
        }
    );
}