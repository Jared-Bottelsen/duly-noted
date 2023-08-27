import { MdFormatBold } from "react-icons/md";
import { MdFormatItalic } from "react-icons/md";
import { MdFormatUnderlined } from "react-icons/md";
import { useState } from "react";

export default function Toolbar({ editor }) {
    const [bold, setBold] = useState(false);
    const [italic, setItalic] = useState(false);
    const [underline, setUnderline] = useState(false);

    const setBoldState = () => {
        editor.chain().focus().toggleBold().run();
        setBold(editor.isActive("bold"));
    }

    const setItalicState = () => {
        editor.chain().focus().toggleItalic().run();
        setItalic(editor.isActive("italic"));
    };

    const setUnderlineState = () => {
        editor.chain().focus().toggleUnderline().run();
        setUnderline(editor.isActive("underline"));
    };

    const setColorState = (stateVariable: boolean) => {
        return stateVariable ? "bg-cream" : "bg-neutral";
    };
    return (
        <>
            <menu className="flex border-solid border-2 border-dark-shade rounded mb-2 w-4/5 p-2">
                <div className="flex justify-evenly items-center text-xl gap-1">
                    <button
                        id="bold"
                        onClick={ setBoldState }
                        className={`
                            p-2
                            ${ setColorState(bold) }
                            border-2
                            border-dark-accent
                            rounded-md
                        `}
                    >
                        <MdFormatBold />
                    </button>
                    <button
                        onClick={ setItalicState }
                        className={`
                            p-2 
                            ${ setColorState(italic) }
                            border-2
                            border-dark-accent
                            rounded-md
                        `}
                    >
                        <MdFormatItalic />
                    </button>
                    <button
                        onClick={ setUnderlineState }
                        className={`
                            p-2
                            ${ setColorState(underline) }
                            border-2
                            border-dark-accent
                            hover:bg-cream
                        `}
                    >
                        <MdFormatUnderlined />
                    </button>
                </div>
            </menu>
        </>
    )
}
