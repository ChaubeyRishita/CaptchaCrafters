const KeyFeatures = () => {
  return (
    <div className="container mx-auto px-4">
      <h1 className="text-5xl font-extrabold highlight mb-8 text-center font-caveat">
        Key Features
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Easy Integration
          </h2>
          <p className="text-gray-600">
            Quickly integrate our CAPTCHA with your website using our simple
            API. Our comprehensive documentation and support team ensure that
            even those with minimal technical knowledge can implement our
            solution effortlessly.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Advanced Security
          </h2>
          <p className="text-gray-600">
            Protect your site from bots with our advanced CAPTCHA technology.
            Our system uses cutting-edge algorithms to distinguish between human
            users and automated bots, ensuring that only legitimate traffic gets
            through.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Customizable
          </h2>
          <p className="text-gray-600">
            Tailor the CAPTCHA to fit your website’s design and user experience.
            Choose from a variety of styles and configurations to match your
            site&apos;s aesthetics and maintain a consistent user interface.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            User-Friendly
          </h2>
          <p className="text-gray-600">
            Provide a seamless experience for your users with our easy-to-solve
            CAPTCHA challenges. We ensure that our CAPTCHAs are not only
            effective but also user-friendly, minimizing frustration while
            maximizing security.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Scalable</h2>
          <p className="text-gray-600">
            Whether you have a small blog or a large e-commerce site, our
            CAPTCHA solutions scale with your needs. Enjoy robust protection no
            matter the size of your user base.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            24/7 Support
          </h2>
          <p className="text-gray-600">
            Our dedicated support team is available around the clock to assist
            you with any issues or questions you may have. Whether you need help
            with integration, customization, or troubleshooting, we are here to
            ensure your CAPTCHA solution works seamlessly at all times.
          </p>
        </div>
      </div>
    </div>
  );
};

export default KeyFeatures;
