"use client";

import gsap from "gsap";
import { lora } from "@/fonts";
import { IoCall } from "react-icons/io5";
import { Typewriter } from "./global";
import { useEffect } from "react";

export default function Hero() {

  useEffect(() => {

    gsap.set( "#hero-content", { y: 90, opacity: 0 } )

    const animation = gsap.to("#hero-content", {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power3.out",
    });

    return () => {
      animation.kill();
    };

  }, []);

  return (
    <section className="w-full flex h-screen items-center justify-center overflow-hidden">

      {/* Foreground website content */}

      <div className="w-full h-400 flex items-center justify-center px-4">

        <div id="hero-content" className="opacity-0 w-full px-6 py-10 mx-auto bg-neutral-200 rounded-4xl shadow-gold-inner text-left sm:text-center md:w-9/12 lg:w-6/12 dark:bg-neutral-950">

          <h1 className={`font-heading font-black tracking-wide text-2xl md:text-3xl md:leading-12 dark:text-primary`}>
            Decoration and Catering for <Typewriter />
          </h1>

            <p className="font-para mt-4 text-base text-black md:px-8 dark:text-white">
              Sunny Decorators provides professional event decoration and catering 
              services for weddings, family gatherings, corporate events, and 
              special occasions. With over 20 years of experience, we specialize in 
              stage decoration, floral arrangements, lighting, catering, and complete
              event setup. We focus on quality services, careful planning, and 
              attention to detail to meet our client needs.
            </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="tel:+923125442264"
              className="flex justify-center border w-full border-primary items-center rounded-full 
              px-5 py-3 text-sm font-semibold text-primary transition bg-neutral-200
              shadow-neutral-500 md:w-6/12 lg:w-4/12 md:mx-auto dark:text-primary dark:bg-neutral-950 hover:bg-neutral-300
              hover:dark:bg-neutral-900"
            >
              <IoCall className="mr-2 size-5 text-primary" />
              <span>CALL NOW</span>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}