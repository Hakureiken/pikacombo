import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string; // Ajoute l'ID utilisateur
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}