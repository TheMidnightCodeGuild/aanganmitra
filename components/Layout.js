import Head from "next/head";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({
  children,
  title = "Aanganmitra - Your Trusted Real Estate Partner",
  description = "Aanganmitra is a leading real estate brokerage firm helping you find your dream property with expert guidance and personalized service.",
}) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
