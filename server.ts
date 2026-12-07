import { Plugin } from "@opencode/plugin"
import { register as register0 } from "./plugins/anti-sycophancy/server.ts"
import { register as register1 } from "./plugins/domain-driven-guide/server.ts"
import { register as register2 } from "./plugins/llm-wiki/server.ts"
import { register as register3 } from "./plugins/spartan/server.ts"
import { register as register4 } from "./plugins/spec-driven-guide/server.ts"
import { register as register5 } from "./plugins/task-master/server.ts"

export default Plugin.define({
  id: "itsolve.ai-toolkit",
  async setup(ctx) {
    await register0(ctx)
    await register1(ctx)
    await register2(ctx)
    await register3(ctx)
    await register4(ctx)
    await register5(ctx)
  },
})
