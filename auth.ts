import NextAuth from "next-auth"
import Google from "next-auth/providers/google"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
          scope: "openid email profile",
        },
      },
    }),
  ],
  pages: {
    signIn: "/calendar",
  },
  callbacks: {
    jwt({ token, user, account }) {
      if (account && user?.email) {
        token.email = user.email
      }
      return token
    },
    session({ session, token }) {
      if (session.user && token.email) {
        session.user.email = String(token.email)
      }
      return session
    },
  },
})
