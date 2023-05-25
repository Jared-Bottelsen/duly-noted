import Header from "../header"

export default function HeaderDropdown({user, userLogout}) {
    return (
        <article 
            className="
                z-50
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
                <Header user={user} imgDimensions={{ height: '30', width: '30'}}/>
                <br />
                {user.email}
            </header>
            <br />
            <nav className="w-full">
                <ul>
                    <button
                        onClick={() => userLogout()}
                        className="
                            w-full
                            p-1
                            border-2
                            hover:bg-main
                            border-light-teal
                            rounded-lg">
                        <li>Sign Out</li>
                    </button>
                </ul>
            </nav>
        </article>
    )
}