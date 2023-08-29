import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Toolbar from "./toolbar/toolbar";
import usePageApi from "~/hooks/pageApi";
import { useUserContext } from "~/hooks/userContext";

const Editor = ({ page, content }) => {
    const { updatePageContent } = usePageApi({contentId: page.id});
    const { currentUser } = useUserContext();

    const updateContent = (content) => {
        updatePageContent.mutate({ pid: page.id, uid: currentUser.id, content: content});
    };

    const editor = useEditor({
        extensions: [
            StarterKit,
            Underline
        ],
        autofocus: 'end',
        editorProps: {
            attributes: {
                class: "p-4"
            }
        },
        content: content,
     }, [content]);

    return (
        <>
            <div className="flex flex-col h-full items-center">
                {
                    page &&
                        <div >
                            <h1 className="py-12 text-4xl text-dark-shade">{page.name}</h1>
                        </div>
                }
                <button onClick={() => updateContent(editor?.getHTML())} type="button">Save Page Content</button>
                <Toolbar editor={editor}/>
                <div className="w-4/5 h-min-content border-2 border-dark-accent rounded">
                    <EditorContent className="ProseMirror" editor={editor} />
                </div>
            </div>
        </>
    )
};

export default Editor;