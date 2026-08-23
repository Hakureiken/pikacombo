import { auth } from "@/lib/auth"; // Assurez-vous que le bon chemin est utilisé
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth(); // Récupère la session utilisateur

  if (!session) {
    return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
  }

  return NextResponse.json({ userId: session.user.id });
}