// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { z } from "zod"

export const codeParams = z.object({
  code: z.string().trim().min(1, "Type the 6-character code.").max(20, "That code is too long."),
})
