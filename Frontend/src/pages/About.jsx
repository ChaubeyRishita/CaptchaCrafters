import { APP_NAME } from "../lib/constants";
import "./about.css";

const About = () => {
  return (
    <div id="about" className="flex flex-col justify-center gap-8">
      <div className="container mx-auto px-4 py-12">
        <section className="mb-12">
          <h1 className="text-5xl font-extrabold highlight mb-8 text-center font-caveat">
            About {APP_NAME}
          </h1>
          <p className="text-gray-700 text-lg">
            At Captcha Crafters, we are dedicated to providing top-notch
            security solutions to protect your website from unwanted bot
            traffic. Our mission is to create a safer and more secure digital
            environment for businesses and users alike. With a focus on
            innovation and user experience, we offer three versatile CAPTCHA
            services: text CAPTCHA, image CAPTCHA, and audio CAPTCHA.
          </p>
        </section>

        <section className="bg-white p-6 rounded-lg shadow-lg mb-12">
          <h2 className="text-4xl font-extrabold highlight mb-8 text-center font-caveat">
            Our Vision
          </h2>
          <p className="text-gray-600">
            We envision a digital world where every website can operate without
            the threat of bots and automated attacks. Our goal is to be at the
            forefront of CAPTCHA technology, continuously improving and evolving
            our services to meet the ever-changing security landscape.
          </p>
        </section>

        <section className="space-y-8 mb-12">
          <h2 className="text-4xl font-extrabold highlight mb-8 text-center font-caveat">
            Our Services
          </h2>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Text CAPTCHA
            </h3>
            <p className="text-gray-600">
              Simple and effective, our text CAPTCHAs require users to enter a
              series of characters displayed on the screen, ensuring that they
              are human and not a bot.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Image CAPTCHA
            </h3>
            <p className="text-gray-600">
              Our image CAPTCHAs ask users to identify objects within images,
              adding an extra layer of security and making it more difficult for
              bots to pass.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Audio CAPTCHA
            </h3>
            <p className="text-gray-600">
              Designed to be accessible for visually impaired users, our audio
              CAPTCHAs provide an audio challenge that users must solve to prove
              their humanity.
            </p>
          </div>
        </section>

        <section className="bg-gray-50 p-6 rounded-lg shadow-lg mb-12">
          <h2 className="text-4xl font-extrabold highlight mb-8 text-center font-caveat">
            Why Choose Us?
          </h2>
          <ul className="list-disc list-inside space-y-4">
            <li className="text-gray-600">
              <strong>Cutting-edge Technology:</strong> We use the latest
              technologies and algorithms to create CAPTCHAs that are both
              secure and user-friendly.
            </li>
            <li className="text-gray-600">
              <strong>Accessibility:</strong> Our solutions are designed with
              accessibility in mind, ensuring that all users, including those
              with disabilities, can easily interact with our CAPTCHAs.
            </li>
            <li className="text-gray-600">
              <strong>Customer Support:</strong> We offer dedicated support to
              help you integrate and manage our CAPTCHA services on your website
              seamlessly.
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-4xl font-extrabold highlight mb-8 text-center font-caveat">
            Our Team
          </h2>
          <p className="text-gray-700">
            Captcha Crafters is powered by a team of passionate security
            experts, software engineers, and customer support professionals who
            are committed to delivering exceptional service. Our team works
            tirelessly to stay ahead of emerging threats and provide robust
            solutions to keep your website safe.
          </p>
        </section>

        <section className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-4xl font-extrabold highlight mb-8 text-center font-caveat">
            Join Us
          </h2>
          <p className="text-gray-700">
            We invite you to join us in our mission to secure the web. Whether
            you’re a small business or a large enterprise, our CAPTCHA solutions
            can help protect your website and provide a better user experience.
            Together, we can create a safer online environment for everyone.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;
