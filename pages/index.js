import Layout from "../components/Layout";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Places from "../components/Places";

export default function Home() {
  return (
    <Layout>
      <Hero />
      {/* <Places /> */}
      <About />
      <Services />
      <Contact />
    </Layout>
  );
}
