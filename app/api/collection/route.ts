import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// 📌 Ajouter une carte
export async function POST(req: Request) {

    try {      
        const { userId, cardId, isOwned } = await req.json();

        if (!userId || !cardId) {
            return NextResponse.json({ message: "Erreur, données manquante" }, { status: 400 });
        }

        const existingUserCard = await prisma.userCard.findFirst({
            where: {
                userId: userId,
                cardId: cardId
            }
        })

        if (!existingUserCard && !isOwned) {
            await prisma.userCard.create({
                data: { userId, cardId },
            });

            return NextResponse.json({ message: "Carte ajoutée" }, { status: 201 });
        }

        if (existingUserCard && isOwned) {
            await prisma.userCard.delete({
                where: {
                    userId_cardId: {
                        userId: userId,
                        cardId: cardId
                    }
                }
            });

            return NextResponse.json({ message: "Carte retiré" }, { status: 201 });
        }

        return NextResponse.json({ message: "Carte déjà dans votre Collection."}, { status: 400 });

    } catch (error) {
        return NextResponse.json({ message: error }, { status: 500 });
    }
}