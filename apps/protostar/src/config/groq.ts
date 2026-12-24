import { createGroq } from "@ai-sdk/groq";

import { processEnv } from "@/config/env";

export const groqProvider = createGroq({
  apiKey: processEnv.GROQ_API_KEY,
});
