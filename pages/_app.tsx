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
import { ApolloProvider } from "@apollo/client";
import client from "@/apollo/client";


export default function App({ Component, pageProps }: AppProps) {
  // @ts-ignore
  const [theme, setTheme] = useState(createTheme(light))
  return (
    <ApolloProvider client={client}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </ApolloProvider>
  );
}
