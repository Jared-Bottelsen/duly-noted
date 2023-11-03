import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Toolbar from "./toolbar/toolbar";
import usePageApi from "~/hooks/pageApi";
import { useUserContext } from "~/hooks/userContext";
import { useCallback, useRef } from "react";
import { useEffect, useState } from "react";

const Editor = ({ page, content }) => {
    const { updatePageContent } = usePageApi({contentId: page.id});
    const { currentUser } = useUserContext();
    const [pageContent, setPageContent] = useState(content);
    let updateTimeout = useRef(setTimeout(() => {}, 0));

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                bulletList: {
                    HTMLAttributes: {
                        class: 'list-disc pl-4'
                    }
                },
                orderedList: {
                    HTMLAttributes: {
                        class: 'list-decimal pl-4'
                    }
                },
            }),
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

    const updateContent = useCallback((content) => {
        updatePageContent.mutate({ pid: page.id, uid: currentUser.id, content: content});
    }, [updatePageContent, page, currentUser]);

    useEffect(() => {
        editor?.on("update", () => {
            if (updateTimeout.current) {
                clearTimeout(updateTimeout.current);
            }

            updateTimeout.current = setTimeout(() => {
                if (editor.getHTML() !== pageContent) {
                    updateContent(editor.getHTML());
                    setPageContent(editor.getHTML());
                }
            }, 4000);
        });

        return () => {
            editor?.off("update");
        }
    }, [content, editor, pageContent, updateTimeout, updateContent]);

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