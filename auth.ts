// Google sign-in (Auth.js v5). Sessions are signed JWT cookies: no database,
// and nothing is stored about the person beyond what the cookie carries.
// Sign-in is only switched on when all three variables are set; until then
// the usage limit is off and reviews keep working (lib/usage.ts).

import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const authConfigured = Boolean(
  process.env.AUTH_SECRET && process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET,
);

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google], // reads AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET
  session: { strategy: "jwt" },
  trustHost: true,
  pages: { error: "/demo" },
});
