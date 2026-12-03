// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { describe, expect, it } from "vitest"
import { cn } from "./cn"

describe("cn", () => {
  it("joins classes and lets the later Tailwind class win", () => {
    expect(cn("px-4 text-ink", false && "hidden", "px-8")).toBe("text-ink px-8")
  })
})
