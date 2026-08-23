import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // adapte le path à ton projet
import { auth } from "@/lib/auth";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "41", 10);
    const session = await auth(); // Récupère la session côté serveur
    const boosters = await prisma.booster.findMany()
    const rarities = await prisma.rarity.findMany()
    const types = await prisma.type.findMany()
    const cards = await prisma.cards.findMany({
        skip: (page - 1) * limit,
        take: limit,
        include: {
            attacks: true,
            ability: true,
            boosters: true
        },
        orderBy: { 
            id: "asc"
        },
    });
    const userCards = await prisma.userCard.findMany({
        where: {
            userId: session?.user?.id
        }
    })
    const total = await prisma.cards.count();

    return NextResponse.json({
        cards,
        session:session?.user?.id,
        userCards,
        boosters,
        rarities,
        types,
        total,
        page,
        totalPages: Math.ceil(total / limit),
    });
}