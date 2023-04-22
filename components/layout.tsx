import { useSession } from "next-auth/react";
import React from "react";
import Navigation from "./navigation/navigation";

export default function Layout({ children }: { children: React.ReactNode}) {
  const { data: session } = useSession();

  async function getUser() {
    const userFetch = await fetch('http://localhost:3000/api/current');
    return userFetch.json();
  }

  return (
    <div className={session ? "flex" : ""}>
      { session && <Navigation user={session.user} userId={getUser()}/> }
      <main>{ children }</main>
    </div>
  )
}
