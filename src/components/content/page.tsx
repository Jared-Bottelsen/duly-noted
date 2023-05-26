import { FaFileAlt } from "react-icons/fa"
import Link from "next/link";
import { useState } from "react";
import { trpc } from "~/utils/trpc";

export default function PageLink({id, link, name, refreshContent}) {
    const [buttonsVisible, setButtonsVisible] = useState(false);

    const deleteMutation = trpc.page.deletePage.useMutation({
        onSuccess: () => refreshContent()
    });

    function deletePage() {
        deleteMutation.mutate(id);
    }
    return (
        <>
            <div
                onMouseEnter={() => setButtonsVisible(true)}
                onMouseLeave={() => setButtonsVisible(false)}
                className="flex justify-between"
            >
                <Link href={link} className="w-full">
                    <div
                        className='
                            flex
                            items-center
                            gap-2
                            text-light-teal
                            text-lg'
                    >
                    <FaFileAlt />
                    <p>{name}</p>  
                    </div>
                </Link>
                {
                    buttonsVisible &&
                        <button
                            className="w-6 h-6 p-0 text-light-teal text-xl flex justify-center items-center mr-2 rounded hover:bg-main"
                            onClick={() => deletePage()}
                        >-</button>
                }
            </div>
        </>
    )
}