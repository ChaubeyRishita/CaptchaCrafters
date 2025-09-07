const Documentation = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Introduction */}
      <section className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Documentation</h1>
        <p className="text-lg text-gray-700">
          Welcome to the Captcha Crafters documentation page. Here you&apos;ll find all the information you need to integrate and use our CAPTCHA solution effectively.
        </p>
      </section>

      {/* Key Features */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">Key Features</h2>
        <div className="space-y-8">
          {/* Feature 1 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Easy Integration</h3>
            <p className="text-gray-600">
              Quickly integrate our CAPTCHA with your website using our simple API. Our comprehensive documentation and support team ensure that even those with minimal technical knowledge can implement our solution effortlessly.
            </p>
          </div>
          {/* Feature 2 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Advanced Security</h3>
            <p className="text-gray-600">
              Protect your site from bots with our advanced CAPTCHA technology. Our system uses cutting-edge algorithms to distinguish between human users and automated bots, ensuring that only legitimate traffic gets through.
            </p>
          </div>
          {/* Feature 3 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Customizable</h3>
            <p className="text-gray-600">
              Tailor the CAPTCHA to fit your website&apos;s design and user experience. Choose from a variety of styles and configurations to match your site&apos;s aesthetics and maintain a consistent user interface.
            </p>
          </div>
          {/* Feature 4 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">User-Friendly</h3>
            <p className="text-gray-600">
              Provide a seamless experience for your users with our easy-to-solve CAPTCHA challenges. We ensure that our CAPTCHAs are not only effective but also user-friendly, minimizing frustration while maximizing security.
            </p>
          </div>
          {/* Feature 5 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Scalable</h3>
            <p className="text-gray-600">
              Whether you have a small blog or a large e-commerce site, our CAPTCHA solutions scale with your needs. Enjoy robust protection no matter the size of your user base.
            </p>
          </div>
          {/* Feature 6 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">24/7 Support</h3>
            <p className="text-gray-600">
              Our dedicated support team is available around the clock to assist you with any issues or questions you may have. Whether you need help with integration, customization, or troubleshooting, we are here to ensure your CAPTCHA solution works seamlessly at all times.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">How It Works</h2>
        <div className="space-y-8">
          {/* Step 1 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Sign Up for a Captcha Crafters Account</h3>
            <p className="text-gray-600">
              Create an account on our platform to access our services. Signing up is quick and easy, and you’ll gain access to all the tools you need to protect your site.
            </p>
          </div>
          {/* Step 2 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Integrate Our API with Your Website</h3>
            <p className="text-gray-600">
              Use our simple API to integrate CAPTCHA functionality into your site. Our detailed documentation guides you through each step of the integration process, making it straightforward to set up.
            </p>
          </div>
          {/* Step 3 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Start Protecting Your Site</h3>
            <p className="text-gray-600">
              Once integrated, your site is protected from automated threats. Monitor and manage your CAPTCHA settings from our user-friendly dashboard, ensuring your site remains secure.
            </p>
          </div>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">Additional Resources</h2>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">API Documentation</h3>
          <p className="text-gray-600 mb-4">
            For detailed information about our API endpoints and parameters, please refer to our <a href="/api-docs" className="text-blue-500 hover:underline">API Documentation</a>.
          </p>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Integration Guide</h3>
          <p className="text-gray-600 mb-4">
            Follow our step-by-step <a href="/integration-guide" className="text-blue-500 hover:underline">Integration Guide</a> to get started with setting up CAPTCHA on your site.
          </p>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Support and Troubleshooting</h3>
          <p className="text-gray-600">
            If you encounter any issues or need help with integration, visit our <a href="/support" className="text-blue-500 hover:underline">Support Page</a> for assistance.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Documentation;
