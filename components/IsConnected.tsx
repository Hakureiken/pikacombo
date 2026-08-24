"use client";
import { useSession } from "next-auth/react";
import { signOut } from "next-auth/react";

export default function IsConnected() {
    const { data: session} = useSession()

  return (
    <>
        {
            session ? 
            <div>
                <span>{ session?.user?.name }</span>
                <button onClick={()=> signOut()}>Déconnexion</button>
            </div>
            :
            <div className="flex gap-[8px]">
                <div><a href="/sign-in"> CONNEXION </a></div>
                /<div><a href="/sign-up"> INSCRIPTION</a></div>
            </div>
        }
    </>
  )
}

