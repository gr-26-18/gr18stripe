"use client";

import { authClient } from "@/lib/auth-client";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <button
          onClick={async () => {
            await authClient.signUp.email({
              email: "alexander.sjotsen@lexicon.se",
              name: "Alexander Sjösten",
              password: "test1234",
            });
          }}
        >
          Create user
        </button>

        <button
          onClick={async () => {
            await authClient.subscription.upgrade({
              plan: "basic",
              successUrl: "http://localhost:3000",
            });
          }}
        >
          Subscribe
        </button>
      </main>
    </div>
  );
}
