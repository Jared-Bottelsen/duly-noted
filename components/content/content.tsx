import Page from "../page/page"
import { useState } from "react"
import { FaFolderOpen } from "react-icons/fa";

export default function Content({content}) {
  const [showChildren, setShowChildren] = useState({});

  const toggleChildren = (name) => {
    setShowChildren({ ...showChildren, [name]: !showChildren[name] });
  };

  return (
    <>
      <div className="pl-6">
        {
          content.map((parent) => {
            return (
              <div key={parent.id}>
                {
                  parent.contentType === 'folder' &&
                  <button
                    onClick={() => toggleChildren(parent.name)} 
                    className='
                      flex
                      gap-2
                      w-full
                      items-center
                      text-light-teal
                      text-lg
                      hover:bg-main
                      hover:bg-opacity-40'
                  >
                    <FaFolderOpen/>
                    <p>{parent.id}</p>
                  </button>
                }
                {
                  parent.contentType === 'page' &&
                    <Page/>
                }
                {
                  parent.children &&
                  <div style={{ display: !showChildren[parent.name] ? "none" : "block" }}>
                    <Content content={parent.children} />
                  </div>
                }
              </div>
            )
          })
        }
      </div>
    </>
  )
}