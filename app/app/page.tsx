import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth, authConfigured } from "@/auth";
import DemoApp from "../demo/DemoApp";
import { signInWithGoogle, signOutOfSecondLook } from "../demo/actions";
import AppSidebar from "./AppSidebar";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Second Look",
  robots: { index: false },
};

// The product side: after Google sign-in, a sidebar and the review workspace.
// Signed-out visitors use the demo on the marketing side instead.
export default async function AppPage() {
  if (!authConfigured) redirect("/demo");
  const session = await auth().catch(() => null);
  if (!session?.user?.email) redirect("/demo");
  const name = session.user.name ?? null;

  return (
    <div className="app-shell">
      <AppSidebar name={name} signOut={signOutOfSecondLook} />
      <div className="app-main">
        <DemoApp signIn={signInWithGoogle} signOut={signOutOfSecondLook} authReady inApp />
      </div>
    </div>
  );
}
