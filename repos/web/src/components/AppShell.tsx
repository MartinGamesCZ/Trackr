import { IdTokenClaims } from "@logto/next";
import { ReactNode } from "react";
import { Navbar } from "./Navbar";

interface IAppShellProps {
  children: ReactNode | ReactNode[];
  ltoClaims: IdTokenClaims;
}

export function AppShell(props: IAppShellProps) {
  return (
    <div className="w-screen min-h-screen overflow-x-hidden flex flex-col">
      <Navbar ltoClaims={props.ltoClaims} />
      {props.children}
    </div>
  );
}
