"use client";
import Image from "next/image";
import FlipCard from "./FlipCard";
function swap() {
    console.log("oui tu swap")
}

export default function Card(props: any) {
    return (
        <>
            {/* <Image src={props.prop.imageUrl} alt={props.prop.name} key={props.prop.id} width={140} height={200} onClick={() => swap()} /> */}
            <FlipCard />
        </>
    )
}