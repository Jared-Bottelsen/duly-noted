import Folder from "./folder";
import Page from "./page"
import { useRouter } from "next/router";
import { useState } from "react"

export default function Content({ content, user, refetchContent, setMenuVisibility}) {
  const [showChildren, setShowChildren] = useState({});
  const router = useRouter();

  const toggleChildren = (id) => {
    setShowChildren({ ...showChildren, [id]: !showChildren[id] });
  };

  return (
    <>
      <div className="pl-4">
        {
          content.map((folders) => {
            return (
              <div key={folders.id}>
                {
                  folders.isFolder &&
                    <Folder
                      toggle={toggleChildren}
                      user={user}
                      folder={folders}
                      id={folders.id}
                      refetchContent={refetchContent}
                      setMenuVisibility={setMenuVisibility}
                    />
                }
                {
                  folders.folders &&
                    <div
                      className="border-l-2 border-light-teal border-spacing-1"
                      style={{ display: !showChildren[folders.id] ? "none" : "block" }}
                    >
                      <Content
                        user={user}
                        content={[...folders?.folders, ...folders?.pages]}
                        refetchContent={refetchContent}
                        setMenuVisibility={setMenuVisibility}
                      />
                    </div>
                }
              </div>
            )
          })
        }
      </div>

      <div className="pl-4">
        {
          content.map((pages) => {
            return (
              <div key={pages.id}>
                {
                  !pages.isFolder &&
                  <Page
                    link={{
                      pathname: '/[user]/page/[pid]',
                      query: { user: router.query.user, pid: pages.id }
                    }}
                    name={pages.name}
                  />
                }
              </div>
            )
          })
        }
      </div>
    </>
  )
}
