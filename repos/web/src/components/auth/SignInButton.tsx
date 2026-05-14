"use client";

interface ISignInButtonProps {
  onSignIn: () => Promise<void>;
}

export function SignInButton(props: ISignInButtonProps) {
  return (
    <button
      onClick={() => {
        props.onSignIn();
      }}
    >
      Sign In
    </button>
  );
}
