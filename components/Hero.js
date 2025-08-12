import Link from "next/link";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="pt-28 md:pt-24 lg:pt-32 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-6 md:space-y-8 animate-fade-in-left text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Find Your Dream
              <span className="text-[#222222] block">Home Today</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl lg:max-w-xl mx-auto lg:mx-0">
              Aanganmitra is your trusted partner in real estate. We help you
              navigate the property market with expert guidance, personalized
              service, and unmatched dedication to finding your perfect home.
            </p>
          </div>
          <div className="relative animate-fade-in-right lg:flex lg:justify-end">
            <Image
              src="/images/hero-bg.svg"
              alt="Hero Image"
              width={1000}
              height={1000}
              quality={100}
              className="rounded-2xl w-full h-auto max-w-[300px] sm:max-w-[400px] mx-auto lg:mx-0 lg:max-w-[500px] lg:h-[500px] object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
