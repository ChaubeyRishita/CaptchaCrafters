import "./contact.css";

const Contact = () => {
  return (
    <div id="contact">
      <div className="container mx-auto px-4 py-12 flex flex-col items-center justify-center gap-8">
        <h2 className="text-5xl font-extrabold highlight mb-8 text-center font-caveat">
          Contact Us
        </h2>
        <p className="text-4xl font-bold">We’d Love to Hear From You!</p>
        <div className="text-lg max-w-3xl text-center">
          <p>
            Whether you have a question about our services, need assistance with
            integration, or just want to share your feedback, our team is here
            to help. Get in touch with us through any of the methods below, and
            we’ll get back to you as soon as possible.
          </p>
          <div className="mt-8">
            <p className="font-bold text-2xl">Contact Information</p>
            <ul className="list-none mt-4 space-y-2">
              <li>
                <strong>Email:</strong> <a href="mailto:support@captchacrafters.com" className="text-blue-500 hover:underline">support@captchacrafters.com</a>
              </li>
              <li>
                <strong>Phone:</strong> <a href="tel:+15551234567" className="text-blue-500 hover:underline">+1 (555) 123-4567</a>
              </li>
              <li>
                <strong>Address:</strong> Captcha Crafters Inc., 1234 Security Lane, Tech City, ST 56789, USA
              </li>
            </ul>
          </div>
          <div className="mt-8">
            <p className="font-bold text-2xl">Support Hours</p>
            <ul className="list-none mt-4 space-y-2">
              <li>Monday to Friday: 9:00 AM - 6:00 PM (EST)</li>
              <li>Saturday: 10:00 AM - 4:00 PM (EST)</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
          <div className="mt-8">
            <p className="font-bold text-2xl">Support Form</p>
            <form className="flex flex-col items-center gap-4 mt-4">
              <input
                className="border-2 border-gray-300 p-2 rounded-md w-full max-w-lg"
                type="text"
                placeholder="Name"
              />
              <input
                className="border-2 border-gray-300 p-2 rounded-md w-full max-w-lg"
                type="email"
                placeholder="Email"
              />
              <input
                className="border-2 border-gray-300 p-2 rounded-md w-full max-w-lg"
                type="text"
                placeholder="Subject"
              />
              <textarea
                className="border-2 border-gray-300 p-2 rounded-md w-full max-w-lg"
                rows="5"
                placeholder="Message"
              ></textarea>
              <button
                className="bg-gray-800 hover:bg-black text-white px-8 py-2.5 text-lg rounded-3xl mt-4"
                type="submit"
              >
                Submit
              </button>
            </form>
          </div>
          <div className="mt-8">
            <p className="font-bold text-2xl">Follow Us</p>
            <ul className="flex gap-4 justify-center mt-4">
              <li>
                <a
                  href="https://twitter.com/captchacrafters"
                  className="text-blue-500 hover:underline"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/company/captchacrafters"
                  className="text-blue-700 hover:underline"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://facebook.com/captchacrafters"
                  className="text-blue-600 hover:underline"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};


export default Contact;
