import withLayoutBasic from "@/libs/layout/LayoutBasics";
import { Stack } from "@mui/material";
import { NextPage } from "next";
import { useState } from "react";

const Agent: NextPage = () => {
    console.log("Community Component Pages Routing");
    const [title, setTitle] = useState<string>("Hello");
    return (
        <div style={{ margin: "20px 0" }}>
            <Stack className="container">agent </Stack>
        </div>
    )
}

export default withLayoutBasic(Agent);