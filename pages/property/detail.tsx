import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import withLayoutBasic from "@/libs/layout/LayoutBasics";
import { Container, Stack } from "@mui/material"

const PropertyDetail = () => {
    const device = useDeviceDetect();

    if (device === "mobile") {
        return <Stack>Propert Detail Mobile</Stack>
    } else {
        return <Container>Property Detail</Container>
    }

}

export default withLayoutBasic(PropertyDetail);