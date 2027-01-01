import withLayoutMain from "@/libs/layout/LayoutHome";
import TrendProperties from "@/libs/components/homepage/TrendProperties";
import PopularProperties from "@/libs/components/homepage/PopularProperties";
import Advertisement from "@/libs/components/homepage/Advertisement";
import TopProperties from "@/libs/components/homepage/TopProperties";
import TopAgents from "@/libs/components/homepage/TopAgents";
import { Stack } from "@mui/material";
import { NextPage } from "next";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
/* import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation"; */

const Home: NextPage = () => {
  const device = useDeviceDetect();

  if (device === "mobile") {
    return <Stack>HomePage Mobile</Stack>
  } else {
    return (
      <Stack className="home-page">
        <Stack flexDirection={"column"}>
          <TrendProperties />
          <PopularProperties />
          <Advertisement />
          <TopProperties />
          <TopAgents />
        </Stack>
      </Stack>
    )
  }
}

export default withLayoutMain(Home);