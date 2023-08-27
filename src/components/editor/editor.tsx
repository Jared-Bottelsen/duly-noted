import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Toolbar from "./toolbar/toolbar";

const Editor = ({ page }) => {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Underline
        ],
        autofocus: true,
        editorProps: {
            attributes: {
                class: "p-4"
            }
        },
        content: page && page.content
     })

    return (
        <>
            <div className="flex flex-col h-full items-center">
                {
                    page &&
                        <div >
                            <h1 className="py-12 text-4xl text-dark-shade">{page.name}</h1>
                        </div>
                }
                <Toolbar editor={editor}/>
                <div className="w-4/5 h-min-content border-2 border-dark-accent rounded">
                    <EditorContent className="ProseMirror" editor={editor} />
                </div>
            </div>
        </>
    )
};

export default Editor;