import prisma from "@/lib/prisma"
import FlipCard from "@/components/FlipCard";
import FiltersCards from "@/components/FiltersCards";
import { auth } from "@/lib/auth";

export default async function CollectionPage() {
    const rarities = await prisma.rarity.findMany();
    const types = await prisma.type.findMany();
    const boosters = await prisma.booster.findMany();
    const allCards = await prisma.cards.findMany({
        skip:0,
        take:100,
        include: {
            attacks: true,
            ability: true,
            boosters: true
        },
        orderBy: {
            id: "asc"
        }
    });
    console.log(allCards[0]);
    console.log(allCards[37]);
    
    const session = await auth(); // Récupère la session côté serveur

    const userCards = await prisma.userCard.findMany({
        where: {
            userId: session?.user?.id
        }
    })

    return (
        <FiltersCards data={session?.user?.id} cards={allCards} userCards={userCards} rarities={rarities} types={types} boosters={boosters} />
    );
}