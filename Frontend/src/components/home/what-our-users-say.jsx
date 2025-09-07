const WhatOurUsersSay = () => {
  return (
    <div className="container mx-auto px-4">
      <h1 className="text-5xl font-extrabold highlight mb-8 text-center font-caveat">
        What Our Users Say
      </h1>
      <div className="space-y-8">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <p className="text-gray-600 italic">
            &quot;Captcha Crafters has significantly reduced spam on our site.
            The integration was seamless, and the support team is fantastic!
            They helped us through every step, and now we have peace of mind
            knowing our site is secure.&quot;
          </p>
          <p className="text-gray-800 font-semibold mt-4">
            - Jane Doe, Webmaster
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg">
          <p className="text-gray-600 italic">
            &quot;A reliable CAPTCHA solution that&apos;s easy to customize and
            use. Highly recommended! Our user experience has improved
            significantly since we started using Captcha Crafters.&quot;
          </p>
          <p className="text-gray-800 font-semibold mt-4">
            - John Smith, IT Manager
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg">
          <p className="text-gray-600 italic">
            &quot;We have been using Captcha Crafters for a few months now, and
            the results are impressive. The number of bot attacks has decreased
            dramatically, and our legitimate users find the CAPTCHAs easy to
            solve.&quot;
          </p>
          <p className="text-gray-800 font-semibold mt-4">
            - Emily Johnson, Developer
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhatOurUsersSay;
