import Layout from "../components/Layout";
import Services from "../components/Services";

export default function ServicesPage() {
  return (
    <Layout
      title="Our Services - Aanganmitra"
      description="Explore our comprehensive real estate services including property buying, selling, renting, and investment advisory."
    >
      <div className="pt-16">
        <Services />
      </div>
    </Layout>
  );
}
