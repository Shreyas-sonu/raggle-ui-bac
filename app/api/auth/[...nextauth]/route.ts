
// app/api/auth/[...nextauth]/route.ts
import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import axios from 'axios';
// import { any } from 'zod';

const handler = NextAuth({
  providers: [
    CredentialsProvider(
      {
      name: 'Credentials',
      credentials: {
        username: { label: 'username', type: 'text' },
        password: { label: 'password', type: 'password' },
      },
      async authorize(credentials) {
        try {
          const formData = new FormData();
        
          const data:any = {
            username: credentials?.username,
            password: credentials?.password,
          }
          Object.keys(data).forEach(key => {
            formData.append(key, data[key]);
          });
        
          const response = await axios.post('http://localhost:8004/users/login/',formData,{
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          });
          const user:any = response.data;
          if (user) {
            return user;
          }
          return null;
        } catch (error) {
          throw new Error('Invalid credentials');
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }: { token: any, user: any }) {
      // console.log("jwt callback token",token)
      // console.log("jwt callback user",user)
      if (user) {
        token.accessToken = user.access_token;
        token.user = user;
      }
      return token;
    },
    async session({ session, token }:{ session: any, token: any }){
      // console.log("session callback",session,token)
      session.accessToken = token.accessToken;
      session.user = token.user;
      return session;
    },
  },
  pages: {
    signIn: '/auth/signin',
  },
  secret: process.env.NEXTAUTH_SECRET as string,
  session:{
    strategy: 'jwt',
    maxAge: 24 * 60 * 60 
  },
});

export { handler as GET, handler as POST };


