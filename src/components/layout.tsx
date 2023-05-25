import Navigation from "./navigation/navigation";
import React from "react";
import { useSession } from "next-auth/react";

export default function Layout({ children }: { children: React.ReactNode}) {
  const { data: session } = useSession();

  return (
    <div className={session ? "flex" : ""}>
      {  
        (session) && 
          <>
            <Navigation currentUser={session.user}/>
          </>
      }
      <main>{ children }</main>
    </div>
  )
}
