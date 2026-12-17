import { defineConfig } from "tsdown";

import { createLibConfig } from "@/index";

export default defineConfig({
  ...createLibConfig(),
  deps: {
    neverBundle: ["tsdown"],
  },
});
