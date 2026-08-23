"use client";
import FlipCard from "./FlipCard";
import { useMemo, useState } from "react";

export default function FiltersCards({ data, cards, userCards, rarities, types, boosters }: any) {
    const [filters, setFilters] = useState<{categories: string[], search: string, packs: string[], rarities: string[], evos: string[], boosters: string[]}>({ categories: [], search: "", packs: [], rarities: [], evos: [], boosters: [] });
    // const [filtersPack, setFiltersPack] = useState<{packs: string[]}>({ packs: [] });

    // add/remove category from the filter
    const handleCategoryChange = (category: any) => {
        setFilters((prevFilters: any) => {

            if (category.includes("Crown") || category.includes("None") || category.includes("Diamond") || category.includes("Star") || category.includes("Shiny") ) {
                const newRarities = prevFilters.rarities.includes(category)
                ? prevFilters.rarities.filter((c: any) => c !== category) // Retirer si déjà sélectionné
                : [...prevFilters.rarities, category]; // Ajouter sinon

                return { ...prevFilters, rarities: newRarities };
            }

            if (category.includes("boo_")) {
                const newBoosters = prevFilters.boosters.includes(category)
                ? prevFilters.boosters.filter((c: any) => c !== category) // Retirer si déjà sélectionné
                : [...prevFilters.boosters, category]; // Ajouter sinon
                return { ...prevFilters, boosters: newBoosters };
            }

            if (category.includes("Supporter") || category.includes("Item")) {
                const newEvos = prevFilters.evos.includes(category)
                ? prevFilters.evos.filter((c: any) => c !== category) // Retirer si déjà sélectionné
                : [...prevFilters.evos, category]; // Ajouter sinon
                console.log(newEvos);
                
                return { ...prevFilters, evos: newEvos };
            }

            const newCategories = prevFilters.categories.includes(category)
            ? prevFilters.categories.filter((c: any) => c !== category) // Retirer si déjà sélectionné
            : [...prevFilters.categories, category]; // Ajouter sinon

        return { ...prevFilters, categories: newCategories };
        });
    };

    const filteredCards = useMemo(() => {
        return cards.filter((card: any) => {

            const matchesCategory =
                filters.categories.length === 0 || filters.categories.includes(card.typesName);

            const matchesSearch =
                !filters.search ||
                card.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                card.attacks[0].toLowerCase().includes(filters.search.toLowerCase()) ||
                card?.attacks[1]?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
                card.abilityEffect.toLowerCase().includes(filters.search.toLowerCase());

            const matchesBoosters = filters.boosters.length === 0 || filters.boosters.some((filtre:any) => card.boosters.some((b:any) => b.id === filtre));

            const matchesRarity = filters.rarities.length === 0 || filters.rarities.includes(card.rarityName);

            const matchesEvo = filters.evos.length === 0 || filters.evos.includes(card.evo);

            return matchesCategory && matchesSearch && matchesBoosters && matchesRarity && matchesEvo;
        });
    }, [filters, cards]);
    
    return (
        <>
            {/* filters */}
            <div className="flex flex-wrap gap-4 justify-evenly" key={"allCards"}>
                <h1 className="w-full text-center text-4xl">Collection de Cartes</h1>
            
                <div key={"filters"} className="w-full flex">
                    {/* Barre de recherche */}
                    <input
                        type="text"
                        placeholder="Rechercher..."
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    />

                    {/* Filtres par catégories (plusieurs possibles) */}
                    <div>
                        {types.map((category: any) => (
                            <label key={category.name} style={{ marginRight: "10px" }}>
                                <input
                                type="checkbox"
                                checked={filters.categories.includes(category.name)}
                                onChange={() => handleCategoryChange(category.name)}
                                />
                                {category.name}
                            </label>
                        ))}
                        {["Trainer - Item", "Trainer - Supporter" ].map((evo) => (
                            <label key={evo} style={{ marginRight: "10px" }}>
                                <input
                                type="checkbox"
                                checked={filters.evos.includes(evo)}
                                onChange={() => handleCategoryChange(evo)}
                                />
                                {evo.split(" ")[2]}
                            </label>
                        ))}
                    </div>

                    {/* Filtres par boosters (plusieurs possibles) */}
                    <div>
                        {boosters.map((boosters: any) => (
                            <label key={boosters.id} style={{ marginRight: "10px" }}>
                                <input
                                type="checkbox"
                                checked={filters.boosters.includes(boosters.id)}
                                onChange={() => handleCategoryChange(boosters.id)}
                                />
                                {boosters.id}
                            </label>
                        ))}
                    </div>

                    {/* Filtres par rareté (plusieurs possibles) */}
                    <div>
                        {rarities.map((rarity: any) => (
                            <label key={rarity.name} style={{ marginRight: "10px" }}>
                                <input
                                type="checkbox"
                                checked={filters.rarities.includes(rarity.name)}
                                onChange={() => handleCategoryChange(rarity.name)}
                                />
                                {rarity.name}
                            </label>
                        ))}
                    </div>
                </div> 

                {/* Affichage des cartes filtrées */}
                {filteredCards.map((card: any) => (
                // <li key={card.id}>{card.title} - {card.category}</li>
                    <FlipCard key={card.id} data={data} cards={card} isOwned={userCards.some((userCard: any) => userCard.cardId === card.id)} />
                ))}
            </div>
        </>
    )
}