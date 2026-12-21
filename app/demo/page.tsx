import type { Metadata } from "next";
import { authConfigured } from "@/auth";
// Read sign-in setup per request, so it always matches the environment.
export const dynamic = "force-dynamic";

import DemoApp from "./DemoApp";
import { signInWithGoogle, signOutOfSecondLook } from "./actions";

export const metadata: Metadata = {
  title: "Try the demo · Second Look",
  description: "Upload one screenshot of any screen and get the five most serious UX problems. Your first review is free.",
};

export default function DemoPage() {
  return <DemoApp signIn={signInWithGoogle} signOut={signOutOfSecondLook} authReady={authConfigured} />;
}
