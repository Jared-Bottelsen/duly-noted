import { MdFormatBold } from "react-icons/md";
import { MdFormatItalic } from "react-icons/md";
import { MdFormatUnderlined } from "react-icons/md";
import { MdFormatListNumbered, MdHorizontalRule, MdOutlineFormatListBulleted } from "react-icons/md";
import { useEffect, useState } from "react";

export default function Toolbar({ editor }) {
    const [bold, setBold] = useState(false);
    const [italic, setItalic] = useState(false);
    const [underline, setUnderline] = useState(false);
    const [list, setList] = useState(false);
    const [orderedList, setOrderedList] = useState(false);
    const [horizontalRule, setHorizontalRule] = useState(false);

    useEffect(() => {
        setBold(editor?.isActive("bold"));
        setItalic(editor?.isActive("italic"));
        setUnderline(editor?.isActive("underline"));
        setList(editor?.isActive("bulletList"));
        setOrderedList(editor?.isActive("orderedList"));    
        setHorizontalRule(editor?.isActive("horizontalRule"));
    }, [editor]);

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

    const setListState = () => {
        editor.chain().focus().toggleBulletList().run();
        setList(editor.isActive("bulletList"));
    };

    const setOrderedListState = () => {
        editor.chain().focus().toggleOrderedList().run();
        setOrderedList(editor.isActive("orderedList"));
    };

    const setHorizontalRuleState = () => {
        editor.chain().focus().setHorizontalRule().run();
        setHorizontalRule(editor.isActive("horizontalRule"));
    };
    return (
        <>
            <menu 
                className="
                    flex
                    text-xl
                    mb-2
                    w-4/5
                    gap-2
                ">
                <div className="flex justify-evenly items-center text-xl gap-1">
                    <button
                        id="bold"
                        onClick={ setBoldState }
                        className={`
                            p-2
                            ${ setColorState(bold) }
                            border-2
                            border-dark-accent
                            hover:bg-cream
                            rounded-md
                            shadow-md
                            shadow-dark-accent
                        `}
                    >
                        <MdFormatBold />
                    </button>
                    <button
                        id="italic"
                        onClick={ setItalicState }
                        className={`
                            p-2 
                            ${ setColorState(italic) }
                            border-2
                            border-dark-accent
                            hover:bg-cream
                            rounded-md
                            shadow-md
                            shadow-dark-accent
                        `}
                    >
                        <MdFormatItalic />
                    </button>
                    <button
                        id="underline"
                        onClick={ setUnderlineState }
                        className={`
                            p-2
                            ${ setColorState(underline) }
                            border-2
                            border-dark-accent
                            hover:bg-cream
                            rounded-md
                            shadow-md
                            shadow-dark-accent
                        `}
                    >
                        <MdFormatUnderlined />
                    </button>
                </div>
                <div
                    className={`
                        flex
                        justify-evenly
                        items-center
                        gap-1
                    `}
                >
                    <button
                        id="ordered-list"
                        onClick={ setListState }
                        className={`
                            p-2
                            border-2
                            border-dark-accent
                            hover:bg-cream
                            rounded-md
                            shadow-md
                            shadow-dark-accent
                            ${setColorState(list)}
                        `}
                    >
                        <MdOutlineFormatListBulleted />
                    </button>
                    <button
                        id="unordered-list"
                        onClick={ setOrderedListState }
                        className={`
                            p-2
                            border-2
                            border-dark-accent
                            hover:bg-cream
                            rounded-md
                            shadow-md
                            shadow-dark-accent
                            ${setColorState(orderedList)}
                        `}
                    >
                        <MdFormatListNumbered />
                    </button>
                </div>
                <div className="flex items-center">
                    <button
                        id="horizontal-rule"
                        onClick={ setHorizontalRuleState }
                        className={`
                            p-2
                            border-2
                            border-dark-accent
                            hover:bg-cream
                            rounded-md
                            shadow-md
                            shadow-dark-accent
                            ${setColorState(horizontalRule)}
                        `}
                    >
                        <MdHorizontalRule />
                    </button> 
                </div>
            </menu>
        </>
    )
}
