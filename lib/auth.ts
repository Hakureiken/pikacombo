import NextAuth from "next-auth";
import authConfig from "./auth.config";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { PrismaClient } from "@prisma/client";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient()

export const { handlers, signIn, signOut, auth } = NextAuth({
    adapter: PrismaAdapter(prisma),
    ...authConfig,
    callbacks: {
      async jwt({ token, user }) {
        // Si c'est le premier appel (après la connexion), ajouter l'ID à token
        if (user) {
          token.id = user.id;
        }
        return token;
      },
      async session({ session, token }) {
        
        if (session.user && token) {
          session.user.id = token.sub ?? ""; // Ajoute l'ID utilisateur de la BDD à la session
        }
        return session;
      },
    },   
})

// Middleware pour vérifier si l'utilisateur est connecté
export async function middleware(req: NextRequest) {
    // Récupère le token de session
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET  });
  
    if (!token) {
      // Redirige vers la page de connexion si l'utilisateur n'est pas authentifié
      return NextResponse.redirect(new URL("/sign-in", req.url));
    }
  
    return NextResponse.next();
  }