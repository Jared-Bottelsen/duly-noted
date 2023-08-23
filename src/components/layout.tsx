import MobileNavigation from "./navigation/mobile-navigation";
import Navigation from "./navigation/navigation";
import React from "react";
import { useSession } from "next-auth/react";
import { useMediaQuery, useTheme } from "@mui/material";

export default function Layout({ children }: { children: React.ReactNode}) {
    const { data: session } = useSession();
    const theme = useTheme();
    const desktop = useMediaQuery(theme.breakpoints.up('lg'));

    return (
        <>
            {  
                session && 
                    <>
                        {  
                        desktop &&
                            <div className={"flex relative"}>
                                <Navigation />
                                <div className="w-full overflow-scroll">
                                    <main>{ children }</main>
                                </div>
                            </div>
                        }          
                        {
                        !desktop &&
                            <div className={"flex flex-col"}>
                                <MobileNavigation />
                                <main>{ children }</main>
                            </div>
                        }          
                    </>
            }
            {
                !session &&
                    <main>{ children }</main>
            }
        </>
    )
}
