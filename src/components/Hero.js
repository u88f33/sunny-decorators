import { IoCall } from "react-icons/io5";

export default function Hero() {
  return (
    <section className="w-full flex h-screen items-center justify-center overflow-hidden">

      {/* Foreground website content */}
      <div className="relative z-10 flex md:w-8/12 mx-auto flex-col h-screen items-center justify-center sm:px-6 text-center text-white">
        <p className="mt-4 md:px-20 text-base font-bold leading-10 sm:leading-14 text-gray-200 md:text-4xl max-md:text-2xl">
          Where Every <span className="text-primary">Celebration</span> Becomes a <span className="text-primary">Beautiful Memory</span>
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="tel:+923125442264"
            className="flex border-2 border-primary items-center rounded-full 
            px-5 py-3 text-sm font-semibold text-primary transition bg-white
            hover:bg-neutral-300 dark:bg-black dark:border-primary 
            dark:hover:bg-neutral-800"
          >
            <IoCall className="mr-2 size-5 text-primary" />
            <span>CALL NOW</span>
          </a>
        </div>
      </div>


    </section>
  );
}