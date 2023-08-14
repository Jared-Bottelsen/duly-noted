import { MdFormatBold } from "react-icons/md";
import { MdFormatItalic } from "react-icons/md";
import { MdFormatUnderlined } from "react-icons/md";

export default function Toolbar() {
    return (
        <>
            <menu className="flex border-solid border-2 border-dark-shade rounded mb-2 w-4/5 p-2">
                <div className="flex justify-evenly items-center text-xl gap-1">
                    <button className="p-2 bg-neutral border-2 border-dark-accent hover:bg-cream rounded-md">
                        <MdFormatBold />
                    </button>
                    <button className="p-2 bg-neutral border-2 border-dark-accent hover:bg-cream rounded-md">
                        <MdFormatItalic />
                    </button>
                    <button className="p-2 bg-neutral border-2 border-dark-accent hover:bg-cream rounded-md">
                        <MdFormatUnderlined />
                    </button>
                </div>
            </menu>
        </>
    )
}
