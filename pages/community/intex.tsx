import { useState } from "react";

const Community = () => {
    console.log("Community Component Pages Routing");
    const [title, setTitle] = useState<string>("Hello");
    return (
        <div>
            Community LIST("");
            <button onClick={() => alert("Hello MIT")} style={{ margin: "15px" }}>PressME</button>
        </div>);
}

export default Community;