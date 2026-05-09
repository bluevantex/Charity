import React, { Suspense } from "react";
import Navbar from "../component/Navbar";
import Herosection from "../component/Herosection";

// const Herosection = React.lazy(
//   () =>
//     new Promise((resolve) => {
//       setTimeout(() => {
//         resolve(import("../component/Herosection"));
//       }, 10000);
//     }),
// );


// import AboutSection from "../component/AboutSection";
 const AboutSection = React.lazy(() => import ("../component/AboutSection"));
import Aboutpage from "./Aboutpage";
import Productpage from "./Productpage";
import Impact from "../component/Impact";
import GetInvolved from "../component/GetInvolved";
import Footer from "../component/Footer";
import Aboutus from "../component/Aboutus";
import Spinner from "../component/Spinner";

const Home = () => {
  return (
    <div>
      <section className="selection:bg-[#5B9F0C] selection:text-black">
        <Navbar />
        <Suspense fallback={<Spinner />}>
          <Herosection />
        </Suspense>

        {/* <Aboutus /> */}
     
        
          <Suspense fallback={<Spinner />}>
            <AboutSection />
          </Suspense>
       

        {/* <Productpage /> */}
        <Aboutpage />
        <Impact />
        <GetInvolved />
        
        <Footer /> 
      
      </section>
    </div>
  );
};

export default Home;
