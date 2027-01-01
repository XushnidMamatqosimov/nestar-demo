import withLayoutBasic from "@/libs/layout/LayoutBasics";
import { Container, Stack } from "@mui/material";
import { NextPage } from "next";

const PropertyList: NextPage = () => {
    console.log("Properties component => Pages router");
    return (
        <>
            <Container>PropertyList </Container>
        </>
    )
}

export default withLayoutBasic(PropertyList);