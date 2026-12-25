import type { Sandbox } from "@vercel/sandbox";

import { generateText } from "ai";

import type {
  RunScriptToolCallPart,
  ShutDownToolCallPart,
} from "@/schemas/message/assistant";
import type {
  RunScriptToolResultPart,
  ShutDownToolResultPart,
} from "@/schemas/message/tool";

import { groqProvider } from "@/config/groq";
import { RUN_SCRIPT_TOOL_NAME, SHUT_DOWN_TOOL_NAME } from "@/constants";
import { db } from "@/db";
import { messageTable } from "@/db/tables/message";
import { MessageSchema } from "@/schemas/message";
import { RunScriptToolInputSchema } from "@/schemas/tools/run-script/input";
import { ShutDownToolInputSchema } from "@/schemas/tools/shut-down/input";
import { runScript } from "@/sequences/run-script";
import { shutDown } from "@/sequences/shut-down";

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

    const runScriptToolCallParts: RunScriptToolCallPart[] = [];
    const shutDownToolCallParts: ShutDownToolCallPart[] = [];
    for (const toolCall of staticToolCalls) {
      switch (toolCall.toolName) {
        case "runScript": {
          const { type, toolCallId, toolName, input } = toolCall;
          runScriptToolCallParts.push({ type, toolCallId, toolName, input });
          break;
        }
        case "shutDown": {
          const { type, toolCallId, toolName, input } = toolCall;
          shutDownToolCallParts.push({ type, toolCallId, toolName, input });
          break;
        }
      }
    }

    const runScriptResults = await Promise.all(
      runScriptToolCallParts.map(async ({ toolCallId, input }) =>
        runScript({ sandbox, toolCallId, ...input }),
      ),
    );
    const runScriptToolResultParts: RunScriptToolResultPart[] =
      runScriptResults.map((result) =>
        result.success
          ? {
              type: "tool-result",
              toolCallId: result.data.meta.toolCallId,
              toolName: "runScript",
              output: { type: "json", value: result.data.value },
            }
          : {
              type: "tool-result",
              toolCallId: result.error.meta.toolCallId,
              toolName: "runScript",
              output: {
                type: "error-json",
                value: {
                  code: result.error.code,
                  message: result.error.message,
                },
              },
            },
      );

    const [firstPart, ...otherParts] = shutDownToolCallParts;
    const shutDownToolResultParts: ShutDownToolResultPart[] = [];
    if (firstPart) {
      const startedAt = new Date().toISOString();
      const shutDownResult = await shutDown(sandbox);
      if (shutDownResult.success) {
        shutDownToolResultParts.push({
          type: "tool-result",
          toolCallId: firstPart.toolCallId,
          toolName: "shutDown",
          output: {
            type: "json",
            value:
              otherParts.length === 0
                ? { startedAt }
                : {
                    startedAt,
                    warning:
                      "The shutDown tool has been called more than once this turn. Only this call will be counted. The others will be dropped.",
                  },
          },
        });
      } else {
        const { code, message } = shutDownResult.error;
        shutDownToolResultParts.push({
          type: "tool-result",
          toolCallId: firstPart.toolCallId,
          toolName: "shutDown",
          output: { type: "error-json", value: { code, message } },
        });
      }

      for (const part of otherParts) {
        shutDownToolResultParts.push({
          type: "tool-result",
          toolCallId: part.toolCallId,
          toolName: "shutDown",
          output: {
            type: "error-json",
            value: {
              code: "DISALLOWED_PARALLEL_TOOL_CALLS_ERROR",
              message: "Only 1 call to the shutDown tool is allowed per turn.",
            },
          },
        });
      }
    }
  } catch (error) {}
}
