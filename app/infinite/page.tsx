"use client";
import { useState, useEffect, useCallback } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import FlipCard from "../../components/FlipCard";
import Image from "next/image";

export default function ListCards() {
    const [toggleone, setToggleone] = useState<any>(false);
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
        myMiss: boolean,
        allCards: boolean,
        toggle: boolean
        }>
        ({ 
            categories: [], 
            search: "", 
            packs: [], 
            rarities: [], 
            evos: [], 
            boosters: [], 
            myCollection: false, 
            myMiss: false,
            allCards: true,
            toggle: toggleone
        });

    // add/remove category from the filter
    const handleFilterChange = (category: any) => {
        setFilters((prevFilters: any) => {

            if (category === "myCollection") {
                return { ...prevFilters, myCollection: !filters.myCollection, myMiss: false, allCards: false}
            }
            if (category === "myMiss") {
                return { ...prevFilters, myMiss: !filters.myMiss, myCollection: false, allCards: false}
            }
            if (category === "allCards") {
                return { ...prevFilters, allCards: !filters.allCards, myCollection: false, myMiss: false}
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

            if (category.includes("Supporter") || category.includes("Item") || category.includes("Tool") ||category.includes("Stadium")) {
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
                toggle: !toggleone
            }),
        });
        const data = await res.json();
        setToggleone(!toggleone);

        setFilters((prevFilters:any) => {
            if (!toggleone) {
                setUserCards(data.userCards);
                return {...prevFilters, toggle: !toggleone, myCollection: true, allCards: false}
            }
            setUserCards(data.userCards);
            return {...prevFilters, toggle: !toggleone, myCollection: false, allCards: true}
        })

        // const data = await res.json();
        // window.location.reload()
    };

    const fetchCards = useCallback(async (pageParam = page, reset = false) => {        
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
        setToggleone(data.user.toggle);
        setCards(prev => reset ? data.cards : [...prev, ...data.cards]);
        setPage(pageParam + 1);
        setSession(data.session);
        console.log("cards après fetchcards");
        console.log(filters.toggle, toggleone);
        
        console.log(cards);
        
        if (pageParam >= data.totalPages) {
            setHasMore(false);
        }

    },[filters, page]);

    useEffect(() => {
        console.log("useEffect est utilisé");
        console.log(userCards);
        
        setPage(1)
        setHasMore(true)
        fetchCards(1, true); // premier chargement
    }, [filters]);
    
    return (
        <>
            {/* filters */}
            <div className="flex gap-4 bg-[#faf9fe] justify-between" key={"allCards"}>
                <div key={"filters"} className="border-r-[#e9e6f7] border-r-[2px] w-[300px] flex flex-wrap sticky top-[60px] p-4 h-[calc(100vh-60px)] content-start">
                    {/* Barre de recherche */}
                    <h3 className="text-xl w-full mb-[6px]">Recherche</h3>
                    <input
                        name="search"
                        className="w-full h-[40px] rounded-[10px] border-solid border-[2px] border-[#e9e6f7] px-[10px]"
                        type="text"
                        placeholder="Rechercher une carte..."
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    />

                    <div className="h-[1px] w-[80%] bg-[#e9e6f7] my-[8px] mx-[auto]"></div>

                    {/* Filtres par catégories (plusieurs possibles) */}
                    <h3 className="text-xl w-full mb-[6px]">Types</h3>
                    <div className="flex flex-wrap justify-evenly gap-x-[12px] h-fit">
                        {types.map((category: any) => (
                            <label key={category.name} className="activeFilter h-fit text-center hover:cursor-pointer">
                                <input
                                type="checkbox"
                                checked={filters.categories.includes(category.name)}
                                onChange={() => handleFilterChange(category.name)}
                                className="hidden"
                                />
                                <div className="flex justify-center items-center rounded-full size-[40px] border">
                                    <Image 
                                        src={`/images/type/${category.name}.png`}
                                        alt={category.name}
                                        width={20}
                                        height={20}
                                    />
                                </div>
                                000 {/* à voir si on met le cumule de carte ou non */}
                            </label>
                        ))}

                        <div className="h-[1px] w-[80%] bg-[#e9e6f7] my-[8px] mx-[auto]"></div>

                        {/* Filtres par rareté (plusieurs possibles) */}
                        <h3 className="text-xl w-full mb-[6px]">Raretés</h3>
                        <div className="flex flex-wrap flex-col h-[120px] w-[100%] w-max-[350px] content-between">
                            {rarities.map((rarity: any, index:number) => (
                                <label key={rarity.name} className={`w-[47%] flex justify-start ${rarity.name=="None" ? "order-last" : `order-${index}`}`}>
                                    <input
                                    type="checkbox"
                                    checked={filters.rarities.includes(rarity.name)}
                                    onChange={() => handleFilterChange(rarity.name)}
                                    />
                                    <div className="relative h-[20px] text-center w-[60px]">
                                        { 
                                            rarity.name == "None" ? <div className="text-left w-full pl-[4px]">Ø</div> 
                                            : 
                                            <Image 
                                                src={rarity.image}
                                                alt={rarity.name}
                                                fill
                                                className="object-contain object-left w-fit pl-[4px]"
                                            />
                                        }
                                    </div>
                                </label>
                            ))}
                        </div>

                        <div className="h-[1px] w-[80%] bg-[#e9e6f7] my-[8px] mx-[auto]"></div>

                        {/* filtre trainer type */}
                        <div className="flex flex-wrap justify-between w-full">
                            <h3 className="text-xl w-full mb-[6px]">Trainer type</h3>
                            {["Item","Supporter","Tool","Stadium"].map((evo) => (
                                <label key={evo} className="w-[47%]">
                                    <input
                                    type="checkbox"
                                    checked={filters.evos.includes(evo)}
                                    onChange={() => handleFilterChange(evo)}
                                    />
                                    {evo}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="h-[1px] w-[80%] bg-[#e9e6f7] my-[8px] mx-[auto]"></div>

                    {/* Filtres par boosters (plusieurs possibles) */}
                    <div className="flex h-fit flex-wrap justify-between gap-x-[8px]">
                        <h3 className="text-xl w-full mb-[6px]">Boosters</h3>
                        {boosters.map((boosters: any) => (
                            <label key={boosters.id}>
                                <input
                                type="checkbox"
                                checked={filters.boosters.includes(boosters.id)}
                                onChange={() => handleFilterChange(boosters.id)}
                                className="mr-[4px]"
                                />
                                {boosters.id}
                            </label>
                        ))}
                    </div>

                    <div className="h-[1px] w-[80%] bg-[#e9e6f7] my-[8px] mx-[auto]"></div>

                    {/* filtre possédé ou non */}
                    <div>
                        <h3 className="text-xl mb-[6px] mt-[8px]">Disponibilité</h3>
                        <div className="h-fit w-full flex">
                            <label key="myCollection">
                                <input
                                type="radio"
                                name="cardsFilter"
                                checked={filters.myCollection}
                                onChange={() => handleFilterChange("myCollection")}
                                />
                                Possédées
                            </label>
                        </div>
                        <div className="h-[fit] w-full flex">
                            <label key="myMiss">
                                <input
                                type="radio"
                                name="cardsFilter"
                                checked={filters.myMiss}
                                onChange={() => handleFilterChange("myMiss")}
                                />
                                Non possédées
                            </label>
                        </div>
                        <div className="h-[fit] w-full flex">
                            <label key="allCards">
                                <input
                                type="radio"
                                name="cardsFilter"
                                checked={filters.allCards}
                                onChange={() => handleFilterChange("allCards")}
                                />
                                Toutes les cartes
                            </label>
                        </div>
                    </div>
                </div> 

                {/* Affichage des cartes filtrées */}
                <div className="w-[calc(100%-350px)] flex flex-wrap items-center p-[10px] justify-between">
                    <h1 className="text-center text-4xl">Ma collection</h1>
                    <div className="text-center flex items-center">
                        {(toggleone == true ? <span className="text-2xl">retirer toutes les cartes de ma collection</span> : <span className="text-2xl">ajouter toutes les cartes à ma collection</span>)}
                        <label className="relative inline-block w-[60px] h-[34px]">
                            <input 
                                className="w-0 h-0 opacity-0 peer"
                                checked={toggleone}
                                type="checkbox" 
                                onChange={()=> handleToggle()}
                            />
                            <div className="peer-checked:bg-blue-500 peer-focus:shadow-[0 0 1px #2196F3] peer-checked:before:translate-x-6
                                before:absolute before:h-[26px] before:w-[26px] before:left-[4px] before:bottom-[4px] before:bg-white before:duration-[0.4s] before:content-[''] before:rounded-[50%] absolute top-0 bottom-0 left-0 right-0 bg-[#ccc] duration-[0.4s] cursor-pointer rounded-[34px] w-full">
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
                        <div className="flex flex-wrap justify-between p-[10px] gap-4">
                            {cards?.map((card: any) => (
                                <FlipCard key={card?.id} session={session} cards={card} isOwned={userCards?.some((userCard: any) => userCard.cardId === card.id)} refreshCards={() => fetchCards(1, true)} />
                            ))}
                        </div>
                    </InfiniteScroll>
                </div>
                
            </div>
        </>
    )
}