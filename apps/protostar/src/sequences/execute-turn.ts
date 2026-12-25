import type { Sandbox } from "@vercel/sandbox";

import { generateText } from "ai";

import { groqProvider } from "@/config/groq";
import { RUN_SCRIPT_TOOL_NAME, SHUT_DOWN_TOOL_NAME } from "@/constants";
import { db } from "@/db";
import { messageTable } from "@/db/tables/message";
import { MessageSchema } from "@/schemas/message";
import { RunScriptToolInputSchema } from "@/schemas/tools/run-script/input";
import { ShutDownToolInputSchema } from "@/schemas/tools/shut-down/input";

export async function executeTurn(sandbox: Sandbox) {
  try {
    const selectedMessages = await db.select().from(messageTable);
    const messages = MessageSchema.array().assert(selectedMessages);

    const { staticToolCalls } = await generateText({
      model: groqProvider("openai/gpt-oss-120b"),
      messages,
      tools: {
        [RUN_SCRIPT_TOOL_NAME]: {
          description:
            "Run TypeScript code with Bun, blocking until completion.",
          inputSchema: RunScriptToolInputSchema,
          strict: true,
        },
        [SHUT_DOWN_TOOL_NAME]: {
          description: "Stop operating..",
          inputSchema: ShutDownToolInputSchema,
          strict: true,
        },
      },
    });
  } catch (error) {}
}
