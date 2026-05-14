import { AppShell } from "@/components/AppShell";
import { SignInButton } from "@/components/auth/SignInButton";
import { logtoConfig } from "@/config/logto";
import {
  getAccessToken,
  getAccessTokenRSC,
  getLogtoContext,
  signIn,
} from "@logto/next/server-actions";

export default async function Page() {
  const { isAuthenticated, claims } = await getLogtoContext(logtoConfig);

  if (!isAuthenticated || !claims)
    return (
      <div>
        <SignInButton
          onSignIn={async () => {
            "use server";

            await signIn({ ...logtoConfig, scopes: ["api:read"] });
          }}
        />
      </div>
    );

  const token = await getAccessTokenRSC(logtoConfig, "http://localhost:3001");

  console.log(token);

  return (
    <AppShell ltoClaims={claims}>
      <p>Hello!</p>
    </AppShell>
  );
}
