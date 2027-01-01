import { light } from "@/scss/MaterialTheme";
import { ThemeProvider } from "@emotion/react";
import { CssBaseline } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import type { AppProps } from "next/app";
import { useState } from "react";
/* import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination"; */
import "../scss/app.scss";
import "../scss/pc/main.scss";
import "../scss/mobile/main.scss"
import Footer from "@/libs/Footer";


export default function App({ Component, pageProps }: AppProps) {
  // @ts-ignore
  const [theme, setTheme] = useState(createTheme(light))
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div id="pc-wrap">
        <Component {...pageProps} />
        <footer id="footer">
          <Footer />
        </footer>
      </div>
    </ThemeProvider>
  );
}
