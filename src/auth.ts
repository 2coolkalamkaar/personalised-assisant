import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "Demo Configuration",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "demo (use demo/demo)" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (credentials?.username === "demo" && credentials?.password === "demo") {
          return { id: "demo-user-1", name: "Rahul", email: "rahul@example.com" }
        }
        return null
      }
    })
  ],
  pages: {
    // optional custom login page, using default for now
  }
})
