// free signals: https://194-242-56-10.sslip.io/m/gh
export type Role = "payer" | "carrier" | "investor" | "warehouse"

export const roleHome: Record<Role, string> = {
  payer: "/payer",
  carrier: "/carrier",
  investor: "/pool",
  warehouse: "/warehouse",
}
