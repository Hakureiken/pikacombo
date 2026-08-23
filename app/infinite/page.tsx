"use client";
import { useState, useEffect, useCallback } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import FlipCard from "../../components/FlipCard";

export default function ListCards() {
    const [toggle, setToggle] = useState<any>(false);
    const [cards, setCards] = useState<any[]>([]);
    const [userCards, setUserCards] = useState<any[]>([]);
    const [boosters, setBoosters] = useState<any[]>([]);
    const [rarities, setRarities] = useState<any[]>([]);
    const [types, setTypes] = useState<any[]>([]);
    const [session, setSession] = useState<any[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [filters, setFilters] = useState<{
        categories: string[], 
        search: string, 
        packs: string[], 
        rarities: string[], 
        evos: string[], 
        boosters: string[], 
        myCollection: boolean, 
        myMiss: boolean
        }>
        ({ 
            categories: [], 
            search: "", 
            packs: [], 
            rarities: [], 
            evos: [], 
            boosters: [], 
            myCollection: false, 
            myMiss: false 
        });

    // add/remove category from the filter
    const handleFilterChange = (category: any) => {
        setFilters((prevFilters: any) => {

            if (category === "myCollection") {
                return { ...prevFilters, myCollection: !filters.myCollection}
            }
            if (category === "myMiss") {
                return { ...prevFilters, myMiss: !filters.myMiss}
            }

            if (category.includes("Crown") || category.includes("None") || category.includes("Diamond") || category.includes("Star") || category.includes("Shiny") ) {
                const newRarities = prevFilters.rarities.includes(category)
                ? prevFilters.rarities.filter((c: any) => c !== category) // Retirer si déjà sélectionné
                : [...prevFilters.rarities, category]; // Ajouter sinon
                
                return { ...prevFilters, rarities: newRarities };
            }

            if (category.includes("P-A") || category.includes("A1") || category.includes("A2") || category.includes("A3") || category.includes("A4") || category.includes("B1")) {
                const newBoosters = prevFilters.boosters.includes(category)
                ? prevFilters.boosters.filter((c: any) => c !== category) // Retirer si déjà sélectionné
                : [...prevFilters.boosters, category]; // Ajouter sinon
            
                return { ...prevFilters, boosters: newBoosters };
            }

            if (category.includes("Supporter") || category.includes("Item")) {
                const newEvos = prevFilters.evos.includes(category)
                ? prevFilters.evos.filter((c: any) => c !== category) // Retirer si déjà sélectionné
                : [...prevFilters.evos, category]; // Ajouter sinon
            
                return { ...prevFilters, evos: newEvos };
            }

            const newCategories = prevFilters.categories.includes(category)
            ? prevFilters.categories.filter((c: any) => c !== category) // Retirer si déjà sélectionné
            : [...prevFilters.categories, category]; // Ajouter sinon

            return { ...prevFilters, categories: newCategories };
        });

    };

    const handleToggle = async () => {
        const res = await fetch(`/api/toggleUser`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                toggle: !toggle
            }),
        });
        // const data = await res.json();
        window.location.reload()
    };

    const fetchCards = useCallback(async (pageParam = page, reset = false) => {
        console.log("________test________");
        
        const res = await fetch(`/api/infiniteFilterCards`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                page: pageParam,
                limit: 41,
                filters
            }),
        });
        const data = await res.json();
        if (reset) {
            setUserCards([...data.userCards]);
        }
        setBoosters([...data.boosters]);
        setRarities([...data.rarities]);
        setTypes([...data.types]);
        setToggle(data.user.toggle);
        setCards(prev => reset ? data.cards : [...prev, ...data.cards]);
        setPage(pageParam + 1);
        setSession(data.session);

        if (pageParam >= data.totalPages) {
            setHasMore(false);
        }
        console.log(filters);

    },[filters, page]);

    useEffect(() => {
        setPage(1)
        setHasMore(true)
        fetchCards(1, true); // premier chargement
    }, [filters]);
    
    return (
        <>
            {/* filters */}
            <div className="flex gap-4 justify-evenly" key={"allCards"}>
                <div key={"filters"} className="w-[22%] flex flex-wrap sticky top-[80px] m-4 h-[calc(100vh-80px)]">
                    {/* Barre de recherche */}
                    <input
                        className="w-full h-[40px] rounded-[10px] border-solid border-[1px] border-[#000000] px-[10px]"
                        type="text"
                        placeholder="Rechercher une carte..."
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    />
                    <label key="myCollection" style={{ marginRight: "10px" }}>
                        <input
                        type="checkbox"
                        checked={filters.myCollection}
                        onChange={() => handleFilterChange("myCollection")}
                        />
                        Afficher ma Collection
                    </label>
                    <label key="myMiss" style={{ marginRight: "10px" }}>
                        <input
                        type="checkbox"
                        checked={filters.myMiss}
                        onChange={() => handleFilterChange("myMiss")}
                        />
                        Afficher les cartes non possédés
                    </label>
                    {/* Filtres par catégories (plusieurs possibles) */}
                    <div>
                        {types.map((category: any) => (
                            <label key={category.name} style={{ marginRight: "10px" }}>
                                <input
                                type="checkbox"
                                checked={filters.categories.includes(category.name)}
                                onChange={() => handleFilterChange(category.name)}
                                />
                                {category.name}
                            </label>
                        ))}
                        {["Trainer - Item", "Trainer - Supporter" ].map((evo) => (
                            <label key={evo} style={{ marginRight: "10px" }}>
                                <input
                                type="checkbox"
                                checked={filters.evos.includes(evo)}
                                onChange={() => handleFilterChange(evo)}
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
                                onChange={() => handleFilterChange(boosters.id)}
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
                                onChange={() => handleFilterChange(rarity.name)}
                                />
                                {rarity.name}
                            </label>
                        ))}
                    </div>
                </div> 

                {/* Affichage des cartes filtrées */}
                <div className="w-[77%]">
                    <h1 className="w-full text-center text-4xl">Ma collection de Cartes</h1>
                    <div className="w-full text-center">
                        {(toggle == true ? "retirer toutes les cartes de ma collection" : "ajouter toutes les cartes à ma collection")}
                        <label className="relative inline-block w-[60px] h-[34px]">
                            <input 
                                className="w-0 h-0 opacity-0 peer"
                                checked={toggle}
                                type="checkbox" 
                                onChange={()=> handleToggle()}
                            />
                            <div className="
                                peer-checked:bg-blue-500 peer-focus:shadow-[0 0 1px #2196F3] 
                                peer-checked:before:translate-x-6
                                before:absolute before:h-[26px] before:w-[26px] 
                                before:left-[4px] before:bottom-[4px] before:bg-white 
                                before:duration-[0.4s] before:content-[''] before:rounded-[50%]
                                absolute top-0 bottom-0 left-0 right-0 bg-[#ccc] duration-[0.4s]
                                cursor-pointer rounded-[34px] w-full">

                            </div>
                        </label>
                    </div>
                    <InfiniteScroll
                        dataLength={cards?.length}
                        next={fetchCards}
                        hasMore={hasMore}
                        loader={<p>Chargement...</p>}
                        endMessage={<p>✅ Toutes les cards sont chargées</p>}
                    >
                        <div className="flex flex-wrap justify-center gap-4">
                            {cards?.map((card: any) => (
                                <FlipCard key={card?.id} session={session} cards={card} isOwned={userCards?.some((userCard: any) => userCard.cardId === card.id)} />
                            ))}
                        </div>
                    </InfiniteScroll>
                </div>
                
            </div>
        </>
    )
}