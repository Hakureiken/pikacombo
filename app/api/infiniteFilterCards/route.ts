import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // adapte le path à ton projet
import { auth } from "@/lib/auth";

export async function POST(req: NextRequest) {
    const body = await req.json();
    const { page = 1, limit = 41, filters = {}} = body
    const session = await auth(); // Récupère la session côté serveur
    const user = await prisma.user.findUnique({
        where: {
            id: session?.user?.id
        }
    })
    const boosters = await prisma.booster.findMany()
    const rarities = await prisma.rarity.findMany()
    const types = await prisma.type.findMany()
    const userCards = await prisma.userCard.findMany({
        where: {
            userId: session?.user?.id
        }
    })
    console.log("filtres");
    console.log(filters);
    // console.log(user);
    
    // construction du where de la requête
    const where:any = {}
    if (filters.boosters?.length) {
        where.boosters = {
            some: {
                id: { in: filters.boosters }
            }
        };
    }
    if (filters.categories?.length) {
        where.type = {
            name: { in: filters.categories }
        };
    }
    if (filters.rarities?.length) {
        where.rarity = {
            name: { in: filters.rarities }
        };
    }
    if (filters.search?.length) {
       where.OR = [
            { name: { contains: filters.search, mode: "insensitive" } },
            { ability: { name: { contains: filters.search, mode: "insensitive" } } },
            { ability: { effect: { contains: filters.search, mode: "insensitive" } } },
            { attacks: { some: { name: { contains: filters.search, mode: "insensitive" } } } },
            { attacks: { some: { effect: { contains: filters.search, mode: "insensitive" } } } },
        ];
    }
    if (filters.evos?.length) {
        where.trainerType = {
            in: filters.evos
        }
    }
    if (filters.myCollection) {
        where.userCard = {
            some: {
                userId: session?.user?.id
            }
        }
    }
    if (filters.myMiss) {
        where.userCard = {
            none: {
                userId: session?.user?.id
            }
        }
    }
    if (filters.allCards) {
        where.userCard = {}
    }
    console.log("where");
    
    console.log(where);
    
    const cards = await prisma.cards.findMany({
        skip: (page - 1) * limit,
        take: limit,
        where,
        include: {
            attacks: true,
            ability: true,
            boosters: true
        },
        orderBy: { 
            id: "asc"
        },
    });
    
    const total = await prisma.cards.count();

    return NextResponse.json({
        cards,
        user,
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