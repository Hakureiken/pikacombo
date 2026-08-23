'use client';

import { signIn } from "next-auth/react"

const Login = () => {
    return (
        <div>
            <button onClick={() => signIn("github", { redirectTo: "/dashboard"})}>Sign In with GitHub</button>
            <button onClick={() => signIn("google", { redirectTo: "/dashboard"})}>Sign In with Google</button>
        </div>
    )
}

export default Login