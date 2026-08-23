// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";
// import { getToken } from "next-auth/jwt";

// export async function middleware(req: NextRequest) {
//   const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

//   // Vérifie si l'utilisateur est connecté
//   if (!token) {
//     return NextResponse.redirect(new URL("/sign-up", req.url));
//   }

//   // Vérifie si l'utilisateur a le rôle "admin"
//   if (req.nextUrl.pathname.startsWith("/admin") && token.role !== "admin") {
//     return NextResponse.redirect(new URL("/unauthorized", req.url));
//   }


//   // Vérifier si l'utilisateur est connecté (exemple : en lisant un cookie)
//   const isAuthenticated = req.cookies.get("auth")?.value === "true";

//   if (!isAuthenticated) {
//     // Rediriger les utilisateurs non authentifiés vers /login
//     return NextResponse.redirect(new URL("/sign-up", req.url));
//   }

//   return NextResponse.next();
// }

export { middleware } from "@/lib/auth";

// Appliquer ce middleware uniquement aux pages test
export const config = {
  matcher: ["/collection"],
};