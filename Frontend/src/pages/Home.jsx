import Hero from "../components/Hero";
import HowItWorks from "../components/home/how-it-works";
import KeyFeatures from "../components/home/key-features";
import WhatOurUsersSay from "../components/home/what-our-users-say";
const Home = () => {
  return (
    <div>
      <Hero />
      <div className="content px-36 lg:px-56 pb-10 space-y-16">
        <div className="flex gap-5 flex-col">
          <h2 className="text-5xl font-extrabold highlight text-center font-caveat">
            About Us
          </h2>
          <p className="leading-7 tracking-wider">
            Captcha Crafters offers robust and easy-to-integrate CAPTCHA
            solutions to protect your websites from automated threats. Our
            service ensures secure and seamless user experiences. With a focus
            on innovation and security, we aim to provide the most reliable
            CAPTCHA service to keep your site safe from malicious activities.
          </p>
        </div>
        <KeyFeatures />
        <HowItWorks />
        <WhatOurUsersSay />
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-extrabold highlight mb-8 text-center font-caveat">
            Contact Us
          </h1>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <p className="text-gray-600 mb-4">
              If you have any questions or need support, feel free to contact
              us. Our team is here to help you with any issues or inquiries you
              may have. We offer dedicated support to ensure you get the most
              out of our services.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
