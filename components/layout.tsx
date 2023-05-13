import { useSession } from "next-auth/react";
import React from "react";
import Navigation from "./navigation/navigation";

export default function Layout({ children }: { children: React.ReactNode}) {
  const { data: session } = useSession();

  return (
    <div className={session ? "flex" : ""}>
      {  
        (session) && 
          <>
            <Navigation user={session.user}/>
          </>
      }
      <main>{ children }</main>
    </div>
  )
}
