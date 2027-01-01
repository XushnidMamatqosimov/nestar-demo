import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import withLayoutBasic from "@/libs/layout/LayoutBasics";
import { Stack } from "@mui/material";
import { NextPage } from "next";
import { useState } from "react";

const Agent: NextPage = () => {
    const device = useDeviceDetect();
    const [title, setTitle] = useState<string>("Hello");

    if (device === "mobile") {
        return <Stack>Agents Mobile</Stack>
    } else {
        return (
            <div style={{ margin: "20px 0" }}>
                <Stack className="container">agent </Stack>
            </div>
        )
    }
}

export default withLayoutBasic(Agent);