import React from "react";
import Hero_Image from "../../assets/Hero.png";
import Business_Vector from "../../assets/set-abstract-distressed-grunge-effect-wide-banner-style 1.png";
import Gradient from "../../assets/Gradient.jpg";


const HeroSection = () => {
  return (
    <section
      style={{
        backgroundImage: `url(${Gradient})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="min-h-screen flex items-center"
    >
      <div className="container flex flex-col lg:flex-row items-center justify-between px-6 lg:px-12 py-16">
        {/* Left Content */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="font-raleway text-4xl md:text-5xl lg:text-[56px] font-extrabold  leading-tight text-secondary-blue">
            Empowering{" "}
            <span
              style={{
                backgroundImage: `url(${Business_Vector})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "100% 100%",
                display: "inline-block",
                padding: "0 10px",
                color: "#fff",
              }}
            >
              Businesses
            </span>{" "}
            with Technology, Property Solutions & Marketing Expertise
          </h1>

          <p className="mt-6 text-gray-700 text-lg lg:text-xl max-w-lg text-center lg:text-left">
            We help companies grow faster through technology, marketing, and
            innovative real estate solutions.
          </p>

        
        </div>

        {/* Right Image */}
        <div className="lg:w-1/2 flex justify-center lg:justify-end mt-10 lg:mt-0">
          <img
            src={Hero_Image}
            alt="Hero"
            className="w-[300px] md:w-[400px] lg:w-[480px] drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
