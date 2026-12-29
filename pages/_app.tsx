import "../styles/globals.css";
import type { AppProps } from "next/app";
import Head from "next/head";
import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { asset } from "../lib/asset";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Muhammad Sidik Asyaky</title>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href={asset("/favicon/apple-touch-icon.png")}
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href={asset("/favicon/favicon-32x32.png")}
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href={asset("/favicon/favicon-16x16.png")}
        />
        <link rel="manifest" href={asset("/favicon/site.webmanifest")} />
      </Head>
      <Layout>
        <Navbar />
        <Component {...pageProps} />
        <Footer />
      </Layout>
    </>
  );
}

export default MyApp;
