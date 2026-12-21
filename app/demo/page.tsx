import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth, authConfigured } from "@/auth";
// Read sign-in setup per request, so it always matches the environment.
export const dynamic = "force-dynamic";

import DemoApp from "./DemoApp";
import { signInWithGoogle, signOutOfSecondLook } from "./actions";

export const metadata: Metadata = {
  title: "Get a second look · Second Look",
  description: "Upload one screenshot of any screen and get the five most serious UX problems. Your first review is free.",
};

export default async function DemoPage() {
  // Signed in: the product, not the marketing side.
  if (authConfigured) {
    const session = await auth().catch(() => null);
    if (session?.user?.email) redirect("/app");
  }
  return <DemoApp signIn={signInWithGoogle} signOut={signOutOfSecondLook} authReady={authConfigured} />;
}
