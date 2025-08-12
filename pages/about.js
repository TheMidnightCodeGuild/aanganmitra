import Layout from "../components/Layout";
import About from "../components/About";

export default function AboutPage() {
  return (
    <Layout
      title="About Us - Aanganmitra"
      description="Learn more about Aanganmitra, a leading real estate brokerage firm committed to helping you find the perfect property."
    >
      <div className="pt-16">
        <About />
      </div>
    </Layout>
  );
}
