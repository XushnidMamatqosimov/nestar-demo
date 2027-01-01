import { Stack } from "@mui/material"
import Head from "next/head"
import Top from "../Top";
import HeaderFilter from "../components/homepage/HeaderFilter";



const withLayoutMain = (Component: any) => {
  return (props: any) => {
    return (
      <>
        <Head>
          <title>Nestar</title>
        </Head>
        <>
          <Stack id={"top"}>
            <Top />
          </Stack>
          <Stack className={"header-main"}>
            <Stack className={"container"}>
              <HeaderFilter />
            </Stack>
          </Stack>

          <Stack id={"main"}>
            <Component {...props} />
          </Stack>

        </>
      </>

    )

  }
}

export default withLayoutMain;
