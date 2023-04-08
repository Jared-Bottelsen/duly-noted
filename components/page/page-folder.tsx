import PageLink from "./page-link";
import { useState } from "react";

export default function PageFolder() {
  const [toggleChildren, setToggleChildren] = useState(false);
  const [caretToggled, setCaretToggled] = useState(false);

  function buttonClicked() {
    setToggleChildren(!toggleChildren);
    setCaretToggled(!caretToggled);
  }

  return(
    <>
      <div className="pl-4 hover:bg-main hover:bg-opacity-40" id="parent-link">
        <PageLink buttonClicked={buttonClicked} caretToggled={caretToggled} />
      </div>
      {
        toggleChildren &&
          <div className="pl-10 hover:bg-main hover:bg-opacity-40" id="child-links">
            <PageLink />
          </div>
      }
    </>
  )
}