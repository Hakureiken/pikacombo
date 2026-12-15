import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // adapte le path à ton projet
import { auth } from "@/lib/auth";

export async function PATCH(req: NextRequest) {
    const { toggle } = await req.json();
    const session = await auth(); // Récupère la session côté serveur

    await prisma.user.update({
        where: {
            id: session?.user?.id
        }, 
        data: {
            toggle: toggle
        }
    })

    if (toggle == true && session?.user.id != undefined) {
        const getAllCards = await prisma.cards.findMany({
            select: {
                id:true
            }
        });

        await prisma.userCard.createMany({
            data: getAllCards.map((card) => ({
                userId:session?.user?.id,
                cardId:card.id
            })),
            skipDuplicates: true
        })

    }

    if (toggle == false && session?.user.id != undefined) {
        await prisma.userCard.deleteMany({
            where: {
                userId: session.user.id
            }
        })
    }

    const userCards = await prisma.userCard.findMany()
    console.log(toggle);
    
    return NextResponse.json({
        message: "ajout de toutes les cartes réussit",
        toggle,
        userCards
    });
}