// Google sign-in (Auth.js v5). Sessions are signed JWT cookies. When a
// database is connected (lib/db.ts), each sign-in also saves the person's
// Google account ID, name and email there, with their free-review count.
// Sign-in is only switched on when all three variables are set; until then
// the usage limit is off and reviews keep working (lib/usage.ts).

import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { recordSignIn } from "@/lib/db";

export const authConfigured = Boolean(
  process.env.AUTH_SECRET && process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET,
);

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google], // reads AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET
  session: { strategy: "jwt" },
  trustHost: true,
  pages: { error: "/demo" },
  events: {
    async signIn({ account, profile, user }) {
      const googleId = account?.providerAccountId ?? profile?.sub ?? null;
      const email = user?.email ?? profile?.email ?? null;
      if (googleId && email) await recordSignIn(googleId, email, user?.name ?? null);
    },
  },
});
