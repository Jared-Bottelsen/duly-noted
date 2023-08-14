import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit";
import styles from './editor.module.scss';
import Toolbar from "./toolbar/toolbar";

const Editor = ({ page }) => {
    const editor = useEditor({
        extensions: [
            StarterKit
        ],
        content: `<p>Hello World! 🌎️</p>`,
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
                <Toolbar />
                <EditorContent className={styles.ProseMirror} editor={editor} />
            </div>
        </>
    )
};

export default Editor;