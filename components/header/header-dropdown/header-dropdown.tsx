import { signOut } from "next-auth/react"
import Header from "../header"

export default function HeaderDropdown(props: any) {
    return (
        <article 
            className="
                absolute
                w-72
                p-4
                flex
                flex-col
                items-start
                bg-dark-color
                bg-dark-accent
                ml-7
                rounded-md
                text-light-teal
                font-bold"
            >
            <header>
                <Header user={props.user} imgDimensions={{ height: '30', width: '30'}}/>
                <br />
                {props.user.email}
            </header>
            <br />
            <nav className="w-full">
                <ul>
                    <button
                        onClick={() => signOut()}
                        className="
                            w-full
                            p-1
                            border-2
                            hover:bg-main
                            hover:bg-opacity-40
                            border-dark-shade
                            rounded-lg">
                        <li>Sign Out</li>
                    </button>
                </ul>
            </nav>
        </article>
    )
}