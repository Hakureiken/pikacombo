import CollectQS from "@/components/CollectQS";
import CollectQSA from "@/components/CollectQSA";
const { PrismaClient } = require('@prisma/client');
const { JSDOM } = require("jsdom");
const prisma = new PrismaClient();
// const prisma = new PrismaClient({log: ['query', 'info', 'warn', 'error'],});
// const prisma = new PrismaClient();

// prisma.$on('query', (event:any) => {
//   console.log('Requête SQL générée:', event.query);
//   console.log('Paramètres:', event.params);
//   console.log('Durée de la requête:', event.duration, 'ms');
// });
var siteToFetch: string[] = []

try {
  
  const response = await fetch('https://pocket.limitlesstcg.com/cards/')
  const html = await response.text()
  const { JSDOM } = require("jsdom");
  const dom = new JSDOM(html);
  const document = dom.window.document;

  document.querySelectorAll(".code.annotation").forEach((element: HTMLElement) => {
    siteToFetch.push(element.innerHTML)
  });
  
} catch (error) {

}
console.log(siteToFetch);

for (const site of siteToFetch) {
  await storeDataPokemon(site);
}

await prisma.$disconnect();

async function storeDataPokemon(site: String) {
  try {
    const response = await fetch(`https://pocket.limitlesstcg.com/cards/${site}?display=full`);
    const html = await response.text();
    console.log(`https://pocket.limitlesstcg.com/cards/${site}?display=full`);

    let cards: { 
      nombre: any;
      name: any;
      hp: any;
      atkName: any;
      atkValue: any;
      atkDescription: any;
      atkNameSecond: any;
      atkValueSecond: any;
      atkDescriptionSecond: any;
      imageUrl: any;
      evo: any;
      energy: any;
      retreat: any;
      illustrator: any;
      abilityName: any;
      abilityEffect: any;
      type: any,
      weakness: any,
      rarity: any,
      pack: any,
      userCard: any;
      decks: any;
    }[] = [];
    const { JSDOM } = require("jsdom");

    const dom = new JSDOM(html);
    const document = dom.window.document;

    document.querySelectorAll(".card-page-main").forEach((card: HTMLElement) => {

      let img = (card.querySelector(".card-image > img") as HTMLElement)?.getAttribute("src")?.trim() || "N/A" // fait

      let pack = CollectQS(".prints-current-details", card)?.split("·")[2]?.trim() || "N/A"

      let hp = CollectQS(".card-text-title", card).split(" - ")[2]?.trim() || "N/A";

      let name = CollectQS(".card-text-name > a", card)?.trim() || "N/A";

      let type = (CollectQS(".card-text-title", card)?.split(" - ").length !== 2 ? CollectQS(".card-text-title", card)?.split(" - ")[1]?.trim() : "") || "";

      let energy = CollectQS(".ptcg-symbol", card)?.trim() || "";

      let textAtkInfo = CollectQSA(".card-text-attack-info",card,0)?.trim()?.replace(/\s+/g, ' ') // regex retire tous les espaces en trop
      let textAtkInfo2 = CollectQSA(".card-text-attack-info",card,1)?.trim()?.replace(/\s+/g, ' ')
      let atkN = textAtkInfo?.split(" ")?.filter((_: any,index: number) => index !== 0 && index !== (textAtkInfo?.split(" ")?.length - 1)).join(" ") || "N/A"; // fait
      let atkV = textAtkInfo?.split(" ")?.filter((_: any, index: number) => index == (textAtkInfo?.split(" ")?.length - 1)).join("") || "N/A"; // fait
      let desc = CollectQSA(".card-text-attack-effect",card,0)?.trim() || "N/A"; // fait

      let abilityName = CollectQS(".card-text-ability-info", card)?.split(":")[1]?.trim() || "N/A";
      let abilityEffect = CollectQS(".card-text-ability-effect", card)?.trim() || "N/A";

      if (desc == "N/A" && atkN == "N/A") {
        desc = CollectQSA(".card-text-section",card,1)?.replaceAll("\"","")?.trim() || "N/A"; // fait
      }

      let atkNS = textAtkInfo2?.split(" ")?.filter((_: any,index: number) => index !== 0 && index !== (textAtkInfo2?.split(" ")?.length - 1)).join(" ") || "N/A"; // fait
      let atkVS = textAtkInfo2?.split(" ")?.filter((_: any, index: number) => index == (textAtkInfo2?.split(" ")?.length - 1)).join("") || "N/A"; // fait
      let descS = CollectQSA(".card-text-attack-effect",card,1)?.trim() || "N/A"; // fait

      let nombre = CollectQS(".prints-current-details > span:not(.text-lg)", card)?.split("·")[0]?.replace(/\s+/g, ' ') || "N/A";
      
      let evo = CollectQS(".card-text-type", card)?.replace(/\s+/g, ' ')?.trim() || "";
      let textWrr = CollectQS(".card-text-wrr", card)?.trim()?.replace(/\s+/g, ' ');
      let weakness = textWrr?.split(" ")[1]?.trim() || ""; // fait

      let retreat = textWrr?.split(" ")[3]?.trim() || ""; // fait

      let illustrator = CollectQS(".card-text-artist > a", card)?.trim() || "N/A";

      let rarity = CollectQS(".prints-current-details", card)?.split("·")[1]?.trim() || "";

      cards.push({ 
        nombre: nombre,
        name: name, 
        hp: hp, 
        atkName: atkN, 
        atkValue: atkV, 
        atkDescription: desc, 
        atkNameSecond: atkNS, 
        atkValueSecond: atkVS, 
        atkDescriptionSecond: descS, 
        imageUrl: img, 
        evo: evo, 
        energy: energy,
        retreat: retreat,
        illustrator: illustrator,
        abilityName: abilityName,
        abilityEffect: abilityEffect,
        type: type,
        weakness: weakness,
        rarity:rarity,
        pack: pack,
        userCard: { connect: [] },
        decks: { connect: [] },
      });
      if (type == "40 HP" || type == "Z") {
        console.log(cards[cards.length - 1]);
      }
    });

    for (let card of cards) {
      const existingCard = await prisma.card.findFirst({
        where: {
          nombre: card.nombre,
          imageUrl: card.imageUrl,
        },
      });
      
      if (!existingCard) {
        await prisma.card.create({
          data: {
            nombre: card.nombre,
            name: card.name,
            hp: card.hp,
            atkName: card.atkName,
            atkValue: card.atkValue,
            atkDescription: card.atkDescription,
            atkNameSecond: card.atkNameSecond,
            atkValueSecond: card.atkValueSecond,
            atkDescriptionSecond: card.atkDescriptionSecond,
            imageUrl: card.imageUrl,
            evo: card.evo,
            energy: card.energy,
            retreat: card.retreat,
            illustrator: card.illustrator,
            abilityName: card.abilityName,
            abilityEffect: card.abilityEffect,
            type: {
              connectOrCreate: {
                where: { name: card.type},
                create: { name:card.type }
              }
            },
            weakness: {
              connectOrCreate: {
                where: { name: card.weakness},
                create: { name: card.weakness}
              }
            },
            rarity: {
              connectOrCreate: {
                where: { name: card.rarity},
                create: { name: card.rarity}
              }
            },
            pack: {
              connectOrCreate: {
                where: { name: card.pack},
                create: { name: card.pack}
              }
            },
            userCard: card.userCard,
            decks: card.decks,
          },
          include: { type: true, weakness: true, rarity: true, pack: true }
        });
      }
    }
  } catch (error) {
    console.error("Erreur :", error );
  } finally {
    
  }
}

export default function PokedexPage() {
  return (
      <div>
          Hi PokedexPage
      </div>
  )
}