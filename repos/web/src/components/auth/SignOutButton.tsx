"use client";

import { PiSignOut } from "react-icons/pi";

interface ISignOutButtonProps {
  onSignOut: () => Promise<void>;
}

export function SignOutButton(props: ISignOutButtonProps) {
  return (
    <button
      onClick={() => {
        props.onSignOut();
      }}
    >
      <PiSignOut size={20} />
    </button>
  );
}
