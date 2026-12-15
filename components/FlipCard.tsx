"use client";
import { useState } from "react";
import Image from "next/image";

const FlipCard = (props: any) => {
    const [isFlipped, setIsFlipped] = useState(false);
        
    // swap face of the card
    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    // FORM -> store user & card
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        let userId = formData.get("userId") as string
        let cardId = formData.get("cardId") as string
        const res = await fetch("/api/collection", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId, cardId, isOwned: props.isOwned }),
        });
        
        if (res) {
            const message = await res.json()
            console.log(message.message); // à convertir en petite pop-up qui prévient que c'est bien enregistré
            await props.refreshCards();
        }
    }

    return (
        <>
            {/* collection of cards */}
            <div className={`flex min-w-200 flex-col p-[8px] rounded-[0.7em] border border-[#e9e6f7] bg-[#fcfcfc] ${props.isOwned ? "shadow-[0_0_10px_#8164dc]" : "grayscale-[70%]"}`}>
                <div className="flex items-center justify-center h-80">
                    <div
                    className="relative w-52 h-80 cursor-pointer perspective-1000"
                    onClick={handleFlip}
                    >
                        <div
                            className={`w-full h-full transition-transform duration-500 transform-style-3d ${
                            isFlipped ? "rotate-y-180" : ""
                            }`}
                        >
                            {/* Recto */}
                            <div className="border-2 border-solid absolute w-full h-full flex items-center justify-center rounded-[0.7em] shadow-lg backface-hidden">
                                <Image fill src={`${props.cards.image}/high.webp`} alt={props.cards.name} key={props.cards.id} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority={false} loading="lazy" />
                            </div>

                            {/* Verso */}
                            <div className="absolute w-full h-full flex items-center justify-center rounded-[0.7em] shadow-lg rotate-y-180 backface-hidden">
                                <Image className="opacity-50" fill src={`${props.cards.image}/high.webp`} alt={props.cards.name} key={props.cards.id} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" loading="lazy" />
                                <div className="absolute opacity-100 h-full w-full ">
                                    <ul>
                                        <li>{props.cards.id}</li>
                                        <li>{props.cards.name}</li>
                                        <li>{props.cards.typesName}</li>
                                        <li>{props.cards.stage}</li>
                                        <li>{props.cards.image}</li>
                                        <li>{props.cards.rarity}</li>
                                        <li>Type : {props.cards.typesName}</li>
                                        <li>Faiblesse : {props.cards.weaknessesName}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {
                    props.isOwned ? 
                    <form onSubmit={handleSubmit} action="" method="post">
                        <button className=" w-full text-center" type="submit">Retirer à la Collection.</button>
                        <input type="hidden" name="isOwned" value={props.isOwned} />
                        <input type="hidden" name="userId" value={props.session} />
                        <input type="hidden" name="cardId" value={props.cards.id} />
                    </form> 
                    :
                    <form onSubmit={handleSubmit} action="" method="post">
                        <button className=" w-full text-center" type="submit">Ajouter à la Collection.</button>
                        <input type="hidden" name="isOwned" value={props.isOwned} />
                        <input type="hidden" name="userId" value={props.session} />
                        <input type="hidden" name="cardId" value={props.cards.id} />
                    </form>
                }
                
            </div>
        </>
    );
};

export default FlipCard;