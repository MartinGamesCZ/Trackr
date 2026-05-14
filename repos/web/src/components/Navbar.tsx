import { IdTokenClaims } from "@logto/next";
import { SignOutButton } from "./auth/SignOutButton";
import { signOut } from "@logto/next/server-actions";
import { logtoConfig } from "@/config/logto";
import { BASE_URL } from "@/config/config";
import { PiClock } from "react-icons/pi";

interface INavbarProps {
  ltoClaims: IdTokenClaims;
}

export function Navbar(props: INavbarProps) {
  return (
    <nav className="w-full h-16 flex flex-row justify-between items-center px-16 shadow-sm">
      <p className="text-xl flex flex-row gap-2 items-center">
        <PiClock size={24} />
        Trackr
      </p>
      <div className="flex flex-row gap-4 items-center">
        <p>{props.ltoClaims.name}</p>
        <SignOutButton
          onSignOut={async () => {
            "use server";

            await signOut(logtoConfig, BASE_URL);
          }}
        />
      </div>
    </nav>
  );
}
