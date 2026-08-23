import { useSession } from "next-auth/react";

export default function Profile() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Loading...</p>;
  if (!session || !session.user?.id) return <p>Not logged in</p>;

  return <p>User ID: {session.user.id}</p>;
}