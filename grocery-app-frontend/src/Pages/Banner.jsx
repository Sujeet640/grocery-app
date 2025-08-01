import React, { useEffect, useState } from "react";
import desktopPic from "../Image/desktopPic.png";
import mobileImg from "../Image/mobilePic.png";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons/faArrowRight";
import { NavLink } from "react-router-dom";

export default function Banner() {
  const [bgImage, setBgImage] = useState(desktopPic);

  useEffect(() => {
    const updateImage = () => {
      const isMobile = window.innerWidth <= 768;
      setBgImage(isMobile ? mobileImg : desktopPic);
    };

    updateImage(); // Run initially
    window.addEventListener("resize", updateImage);

    return () => window.removeEventListener("resize", updateImage);
  }, []);

  return (
    <section className="w-full lg:py-[40px] p-[20px] ">
      <div
        //   md:pb-0 px-4 md:pl-18 lg:pl-24
        className="max-w-[1320px] mx-auto py-[130px]  p-[40px]   text-center lg:pl-24  bg-cover bg-center rounded-xl"
        style={{
            backgroundImage: `url(${bgImage})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
      >
        <div className="lg:w-[450px]   ">
          <h1 className="lg:text-[50px] text-[25px] font-bold lg:text-left text-gray-800 leading-20 ">
            Khet ki sudhata aapke ghar tak.
          </h1>
        </div>
        <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8 items-center ">
          <NavLink to={'/products'}>

          <button className="bg-green-500 py-2 px-4 text-white rounded-[5px] hover:bg-green-600 ">
            Shop now
          </button>
          </NavLink>
          <span className="text-gray-800 text-[17px] lg:block hidden ">
            Explore Deals{" "}
            <FontAwesomeIcon
              icon={faArrowRight}
              className="text-[17px] leading-[20px] ml-1 "
            />{" "}
          </span>
        </div>
      </div>
    </section>
  );
}
