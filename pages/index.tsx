import withLayoutMain from "@/libs/layout/LayoutHome";
import { Box, Container, Stack } from "@mui/material";
import { brown } from "@mui/material/colors";
import { NextPage } from "next";

const Home: NextPage = () => {
  return (
    <>
      <Stack>
        <Stack flexDirection={"column"}>
          <Stack>
            <Box className="container">Trend Properties</Box>
          </Stack>
          <Stack>
            <Box className="container">Popular Properties</Box>
          </Stack>
          <Stack>
            <Box className="container">Advertisement</Box>
          </Stack>
          <Stack>
            <Box className="container">Top Properties</Box>
          </Stack>
          <Stack>
            <Box className="container">Top Agents</Box>
          </Stack>
        </Stack>
      </Stack>

    </>
  )
}

export default withLayoutMain(Home);