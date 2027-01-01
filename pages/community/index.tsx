import withLayoutBasic from "@/libs/layout/LayoutBasics";
import { NextPage } from "next";
import { useState } from "react";

const Community: NextPage = () => {
    console.log("Community Component Pages Routing");
    const [title, setTitle] = useState<string>("Hello");
    return (
        <div>
            Community LIST("");
            <button onClick={() => alert("Hello MIT")} style={{ margin: "15px" }}>PressME</button>
        </div>);
}

export default withLayoutBasic(Community);