import Image from "next/image";
const Services = () => {
  const services = [
    {
      icon: (
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z"
          />
        </svg>
      ),
      title: "Property Buying",
      description:
        "Expert guidance through the entire buying process, from property search to closing.",
      features: [
        "Property search and shortlisting",
        "Market analysis and pricing",
        "Negotiation support",
        "Legal documentation assistance",
      ],
    },
    {
      icon: (
        <svg
          className="w-6 h-6 text-white"
          id="Layer_1"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 122.88 122.88"
          fill="currentColor"
        >
          <path d="M30.27,0H92.61a30.35,30.35,0,0,1,30.27,30.27V92.61a30.35,30.35,0,0,1-30.27,30.27H30.27A30.35,30.35,0,0,1,0,92.61V30.27A30.35,30.35,0,0,1,30.27,0Zm8.11,55.28,3.91-8.81H57a5.59,5.59,0,0,0-1-1.84,6.8,6.8,0,0,0-1.72-1.56A9.57,9.57,0,0,0,52.06,42a8.38,8.38,0,0,0-2.67-.41h-11l3.91-8.81H84.5l-3.91,8.81H70.39a6.73,6.73,0,0,1,1.13,1.08,9.45,9.45,0,0,1,.92,1.26,11.6,11.6,0,0,1,.66,1.32,5.35,5.35,0,0,1,.35,1.22h11l-3.91,8.81h-8A14.78,14.78,0,0,1,70,59.52a21.52,21.52,0,0,1-4,3.6,25.92,25.92,0,0,1-5,2.68,24.06,24.06,0,0,1-5.48,1.47L77.61,90.1H60.08L40.3,68.41V60.32h8.76a7.54,7.54,0,0,0,2.48-.41,9.09,9.09,0,0,0,2.27-1.13,8.39,8.39,0,0,0,1.8-1.6,5.62,5.62,0,0,0,1.08-1.9ZM92.61,12.1H30.27A18.23,18.23,0,0,0,12.1,30.27V92.61a18.23,18.23,0,0,0,18.17,18.17H92.61a18.23,18.23,0,0,0,18.17-18.17V30.27A18.23,18.23,0,0,0,92.61,12.1Z" />
        </svg>
      ),
      title: "Property Selling",
      description:
        "Maximize your property's value with our professional selling services.",
      features: [
        "Property valuation",
        "Marketing and promotion",
        "Buyer screening",
        "Closing coordination",
      ],
    },
    {
      icon: (
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
      title: "Property Renting",
      description:
        "Find the perfect rental property or list your property for rent with ease.",
      features: [
        "Rental property search",
        "Tenant screening",
        "Lease agreement assistance",
        "Property management",
      ],
    },
    {
      icon: (
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
      title: "Investment Advisory",
      description:
        "Strategic investment advice to help you build wealth through real estate.",
      features: [
        "Market analysis",
        "Investment planning",
        "Portfolio management",
        "ROI optimization",
      ],
    },
    {
      icon: (
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
      title: "Legal Support",
      description:
        "Comprehensive legal assistance for all your real estate transactions.",
      features: [
        "Document preparation",
        "Legal consultation",
        "Title verification",
        "Compliance assistance",
      ],
    },
    {
      icon: (
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
      title: "24/7 Support",
      description:
        "Round-the-clock customer support to address all your queries and concerns.",
      features: [
        "Emergency assistance",
        "Quick response times",
        "Dedicated relationship manager",
        "Ongoing support",
      ],
    },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Our Services
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
            Comprehensive real estate services tailored to meet all your
            property needs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow card-hover animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#222222] rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                {service.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                {service.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
                {service.description}
              </p>
              <ul className="text-xs sm:text-sm text-gray-500 space-y-1">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>• {feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
