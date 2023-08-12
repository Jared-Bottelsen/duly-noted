import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit";
import styles from './editor.module.scss';

const Editor = () => {
    const editor = useEditor({
        extensions: [
            StarterKit
        ],
        content: `<p>Hello World! 🌎️</p>`,
    })

    return (
        <div className="h-screen flex justify-center items-center">
            <EditorContent className={styles.ProseMirror} editor={editor} />
        </div>
    )
};

export default Editor;