import Page from "./page"
import { useState } from "react"
import Folder from "./folder";
import { useRouter } from "next/router";

export default function Content({ content }) {
  const [showChildren, setShowChildren] = useState({});
  const router = useRouter();

  const toggleChildren = (name) => {
    setShowChildren({ ...showChildren, [name]: !showChildren[name] });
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
                    <Folder toggle={toggleChildren} name={folders.name}/>
                }
                {
                  folders.children &&
                    <div
                      className="border-l-2 border-light-teal border-spacing-1"
                      style={{ display: !showChildren[folders.name] ? "none" : "block" }}
                    >
                      <Content content={folders.children} />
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