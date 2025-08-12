import Layout from "../components/Layout";
import Contact from "../components/Contact";

export default function ContactPage() {
  return (
    <Layout
      title="Contact Us - Aanganmitra"
      description="Get in touch with Aanganmitra for personalized real estate assistance. Contact us today for expert guidance."
    >
      <div className="pt-16">
        <Contact />
      </div>
    </Layout>
  );
}
