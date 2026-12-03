// free signals: https://194-242-56-10.sslip.io/m/gh
import { JoinInviteScreen } from "@/modules/onboarding/components/JoinInviteScreen"

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  return <JoinInviteScreen key={token} id={token} />
}
