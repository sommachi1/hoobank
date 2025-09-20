import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import styles from "./style";
import {
  Billing,
  Business,
  CardDeal,
  Clients,
  CTA,
  Footer,
  Navbar,
  Stats,
  Testimonials,
  Hero,
} from "./components";

import Product from "./Pages/Product";
import Solutions from "./Pages/Solutions";
import Enterprise from "./Pages/Enterprise";
import Pricing from "./Pages/Pricing";

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <Router>
      <div className="bg-black w-full overflow-hidden">
        {/* Navbar always visible */}
        <div className={`${styles.paddingX} ${styles.flexCenter}`}>
          <div className={`${styles.boxWidth}`}>
            <Navbar />
          </div>
        </div>

        <Routes>
          {/* Homepage */}
          <Route
            path="/"
            element={
              <>
                <div className={`bg-primary ${styles.flexStart}`}>
                  <div className={`${styles.boxWidth}`} data-aos="fade-up">
                    <Hero />
                  </div>
                </div>

                <div
                  className={`bg-primary ${styles.paddingX} ${styles.flexCenter}`}
                >
                  <div className={`${styles.boxWidth}`}>
                    <div data-aos="fade-up">
                      <Stats />
                    </div>
                    <div data-aos="fade-right">
                      <Business />
                    </div>
                    <div data-aos="fade-left">
                      <Billing />
                    </div>
                    <div data-aos="zoom-in">
                      <CardDeal />
                    </div>
                    <div data-aos="fade-up">
                      <Testimonials />
                    </div>
                    <div data-aos="fade-left">
                      <Clients />
                    </div>
                    <div data-aos="fade-up">
                      <CTA />
                    </div>
                    <div data-aos="fade-up">
                      <Footer />
                    </div>
                  </div>
                </div>
              </>
            }
          />

          {/* Other pages */}
          <Route path="/product" element={<Product />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/enterprise" element={<Enterprise />} />
          <Route path="/pricing" element={<Pricing />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
