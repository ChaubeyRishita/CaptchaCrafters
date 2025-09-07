const HowItWorks = () => {
  return (
    <div className="container mx-auto px-4">
      <h1 className="text-5xl font-extrabold highlight mb-8 text-center font-caveat">
        How It Works
      </h1>
      <div className="space-y-8">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Sign Up for a Captcha Crafters Account
          </h2>
          <p className="text-gray-600">
            Create an account on our platform to access our services. Signing up
            is quick and easy, and you’ll gain access to all the tools you need
            to protect your site.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Integrate Our API with Your Website
          </h2>
          <p className="text-gray-600">
            Use our simple API to integrate CAPTCHA functionality into your
            site. Our detailed documentation guides you through each step of the
            integration process, making it straightforward to set up.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Start Protecting Your Site
          </h2>
          <p className="text-gray-600">
            Once integrated, your site is protected from automated threats.
            Monitor and manage your CAPTCHA settings from our user-friendly
            dashboard, ensuring your site remains secure.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
