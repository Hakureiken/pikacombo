import { create } from "domain";
import { connect } from "http2";

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
// {log: ['query', 'info', 'warn', 'error'],}
// const prisma = new PrismaClient();

async function storeSetsPokemon() {
    console.log("Les Sets");

    // on récupère les sets du jeu tcgp 
    const response = await fetch('https://api.tcgdex.net/v2/en/series/tcgp');
    
    const { sets } = await response.json();
    console.log(sets);
    try {
        // on check et créé si besoin les sets dans la bdd
        for (let set of sets) {            
            const existingSets = await prisma.set.findFirst({
                where: {
                    id: set.id
                },
            });
            
            if (!existingSets) {
                await prisma.set.create({
                    data: {
                        cardCount: set?.cardCount,
                        id: set.id,
                        logo: set?.logo ?? "",
                        name: set?.name,
                        symbol: set?.symbol ?? ""
                    }
                });
            }
        }
    } catch (error) {
        console.log(error);
    }
}

async function getSetsPokemon() {
    // on récupère la liste des sets précédemment stocké en bdd
    const allSetsPokemon = await prisma.set.findMany()
    console.log(allSetsPokemon);
    
    return allSetsPokemon;
}

async function storeDataGlobalPokemon() {
    console.log("Les données globales");

    const allSets = await getSetsPokemon();

    for (const set of allSets) {
        // on récupère les données globales de chaque pokemon de chaque set
        const response = await fetch('https://api.tcgdex.net/v2/en/sets/'+set.id);
        const { cards } = await response.json();
        console.log("fetch data global fait");

        // on check et créé si besoin les pokemons dans la bdd (avec les données existantes)
        for (const card of cards) {
            const existingCards = await prisma.cards.findFirst({
                where: {
                    id: card.id
                },
            });
            
            if (!existingCards) {
                await prisma.cards.create({
                    data: {
                        id: card.id,
                        image: card?.image,
                        localId: card?.localId,
                        name: card?.name,
                        set: {
                            connect: {id: set.id}
                        }
                    }
                });
            }
        }
    }
}

async function storeDetailledDataPokemon() {
    console.log("Les données détaillées");
    
    // on récupère toutes les cartes qu'on a déjà stocké en bdd
    const globalDataPokemon = await prisma.cards.findMany()
    // on check si la carte existe déjà et on l'update si nécessaire
    for (const dataPokemon of globalDataPokemon) {
        const updateDataPokemon = await prisma.cards.findFirst({
            where: {
                id: dataPokemon?.id
            }
        })
        console.log("_______dataPokemon_______");
        // console.log(dataPokemon);
        // on récupère les données détaillées de chaque carte une par une
        const response = await fetch('https://api.tcgdex.net/v2/en/sets/'+`${dataPokemon.setId}/${dataPokemon.localId}`);
        // const response = await fetch('https://api.tcgdex.net/v2/en/sets/A1/123');
        const detailledCard = await response.json();
        // detailledCard?.attacks?.map((data:{cost: any; name: any; effect: any; damage: any;})=> console.log(data.name,data.cost));
        console.log("_______detailledCard_______");
        console.log(detailledCard);
        
        if (updateDataPokemon) {
            // check puis creation si besoin des attaques
            try {
                await prisma.cards.update({
                    data: {
                        attacks: {
                            connectOrCreate: detailledCard?.attacks?.map((attacks: any) => ({
                                where: {
                                // 👇 critère d’unicité (doit exister en DB)
                                // par ex. name + damage + effect
                                // il faut donc un index unique sur ces champs dans Attack
                                    name_damage_effect: {
                                        name: attacks.name,
                                        damage: String(attacks.damage) ?? "",
                                        effect: attacks.effect ?? ""
                                    }
                                },
                                create: {
                                    name: attacks?.name,
                                    damage: String(attacks?.damage) ?? "",
                                    effect: attacks?.effect,
                                    cost: attacks?.cost
                                }
                            })) ?? []
                        },
                        ability: detailledCard?.abilities ? {
                            connectOrCreate: {
                                where: {
                                    type_name_effect: {
                                        type: detailledCard?.abilities[0]?.type,
                                        name: detailledCard?.abilities[0]?.name,
                                        effect: detailledCard?.abilities[0]?.effect
                                    }
                                },
                                create: {
                                    type: detailledCard?.abilities[0]?.type,
                                    name: detailledCard?.abilities[0]?.name,
                                    effect: detailledCard?.abilities[0]?.effect
                                }
                            } 
                        } : undefined,
                        boosters: {
                            // connectOrCreate: detailledCard?.boosters?.map((booster:any) => ({
                            //     where: {
                            //         id: booster.id
                            //     },
                            //     create: {
                            //         id: booster?.id,
                            //         name: booster?.name
                            //     }
                            // })) ?? []
                            connectOrCreate: {
                                where: {
                                    id: detailledCard?.set?.id
                                },
                                create: {
                                    id: detailledCard?.set?.id,
                                    name: detailledCard?.set?.name
                                }
                            } 
                        },
                        weakness: detailledCard.weaknesses ? {
                            connectOrCreate: {
                                where: {
                                    name: detailledCard?.weaknesses[0]?.type
                                },
                                create: {
                                    name: detailledCard?.weaknesses[0]?.type
                                }
                            }
                        } : undefined,
                        type: detailledCard.types ? {
                            connectOrCreate: {
                                where: {
                                    name: detailledCard?.types[0]
                                },
                                create: {
                                    name: detailledCard?.types[0]
                                }
                            }
                        } : undefined,
                        rarity: detailledCard?.rarity ? {
                            connectOrCreate: {
                                where: {
                                    name: detailledCard?.rarity
                                },
                                create: {
                                    name: detailledCard?.rarity,
                                    image: `/images/rarity/${detailledCard?.rarity.replace(/\s+/g, "_")}.png`
                                }
                            }
                        } : undefined,
                        category: detailledCard?.category,
                        illustrator: detailledCard?.illustrator,
                        variants: detailledCard?.variants,
                        effect: detailledCard?.effect,
                        trainerType: detailledCard?.trainerType,
                        hp: detailledCard?.hp, 
                        evolveFrom: detailledCard?.evolveFrom, 
                        stage: detailledCard?.stage, 
                        suffix: detailledCard?.suffix, 
                        retreat: detailledCard?.retreat, 
                    },
                    where: {
                        id: detailledCard?.id
                    }
                })
                console.log("check");
                
            } catch (error) {
                console.log("error : " + error);
                
            }
            
        }
    }
    console.log("_______FINISH_______");
    
    return true;
}

storeSetsPokemon();

storeDataGlobalPokemon();

storeDetailledDataPokemon();

export default function TestApi () {
    return (
        <div>
            Hello, test API TCGP.
        </div>
    )
}