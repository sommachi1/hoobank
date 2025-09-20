import { FaLock, FaGlobe, FaCode, FaArrowRight } from "react-icons/fa";
import styles from "../style";
import Footer from "../components/Footer"
import Clients from "../components/Clients"

const Product = () => {
  return (
    <div className="bg-primary w-full">
      {/* Hero Section */}
      <section
        className={`${styles.boxWidth} ${styles.paddingY} text-center mx-auto`}
      >
        <h1 className={styles.heading2}>Powerful payments, built for growth</h1>
        <p className="text-white max-w-[700px] mx-auto mt-6 text-[18px] leading-[30px]">
          Our product helps businesses of all sizes accept payments globally,
          scale securely, and integrate seamlessly with your workflow.
        </p>
        <button className="mt-10 flex items-center mx-auto bg-blue-gradient px-6 py-3 rounded-[10px] font-poppins font-medium text-[18px] text-primary">
          Get Started <FaArrowRight className="ml-2" />
        </button>
      </section>

      {/* Features Grid */}
      /* Features Section — updated so left & right margins are symmetrical */
<section className={`${styles.paddingY} ${styles.flexCenter}`}>
  <div className={`${styles.boxWidth} ${styles.marginX} mx-auto`}>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="bg-black-gradient p-8 rounded-[20px] transform transition-transform duration-300 hover:scale-105">
        <FaLock className="text-blue-400 text-3xl mb-4" />
        <h3 className="text-white text-xl font-semibold mb-2">
          Secure by default
        </h3>
        <p className="text-white text-[16px] leading-[28px]">
          End-to-end encryption and compliance with global standards to keep
          your payments safe.
        </p>
      </div>

      <div className="bg-black-gradient p-8 rounded-[20px] transform transition-transform duration-300 hover:scale-105">
        <FaGlobe className="text-blue-400 text-3xl mb-4" />
        <h3 className="text-white text-xl font-semibold mb-2">
          Global reach
        </h3>
        <p className="text-white text-[16px] leading-[28px]">
          Accept payments in multiple currencies and expand your business
          worldwide.
        </p>
      </div>

      <div className="bg-black-gradient p-8 rounded-[20px] transform transition-transform duration-300 hover:scale-105">
        <FaCode className="text-blue-400 text-3xl mb-4" />
        <h3 className="text-white text-xl font-semibold mb-2">
          Developer friendly
        </h3>
        <p className="text-white text-[16px] leading-[28px]">
          Clean APIs and flexible SDKs to let you integrate payments your way.
        </p>
      </div>
    </div>
  </div>
</section>


      {/* Developer Code Example */}
      <section className={`bg-black ${styles.paddingY} px-6 md:px-12`}>
        <div
          className={`${styles.boxWidth} grid md:grid-cols-2 gap-12 items-center mx-auto`}
        >
          <div>
            <h2 className={styles.heading2}>
              Built for developers, loved by businesses
            </h2>
            <p className="text-white mt-6 mb-6 text-[16px] leading-[28px]">
              Our payment APIs are designed for fast integration, with detailed
              docs and examples to help you go live quickly.
            </p>
            <button className="bg-blue-gradient px-6 py-3 rounded-[10px] font-poppins font-medium text-[18px] text-primary">
              Explore API Docs
            </button>
          </div>
          <div className="bg-black-gradient border border-gray-800 rounded-lg p-6 font-mono text-sm text-dimWhite">
            <pre>
              {`fetch("/api/checkout", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ amount: 2000, currency: "usd" })
}).then(res => res.json())
  .then(data => console.log(data));`}
            </pre>
          </div>
        </div>
      </section>

      {/* Trusted by */}
      <section
        className={`${styles.boxWidth} ${styles.paddingY} text-center mx-auto`}
      >
        <h3 className="text-white mb-10 text-[18px] leading-[28px]">
          Trusted by leading companies
        </h3>
        <div>
          <Clients />
        </div>
      </section>

      {/* CTA Footer */}
     {/* CTA Footer */}
<section className={`${styles.boxWidth} ${styles.paddingY}`}>
  <div className="bg-black-gradient border border-dimWhite rounded-[20px] py-16 px-6 text-center mx-4 md:mx-0">
    <h2 className={styles.heading2}>
      Ready to start accepting payments?
    </h2>
    <p className="text-white mb-6 mt-6 text-[16px] leading-[28px]">
      Create an account and integrate in minutes.
    </p>
    <button className="bg-blue-gradient px-6 py-3 rounded-[10px] font-poppins font-medium text-[18px] text-primary">
      Sign Up Now
    </button>
  </div>
</section>

<Footer />

    </div>
  );
};

export default Product;
