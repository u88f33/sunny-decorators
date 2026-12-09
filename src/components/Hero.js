import { IoCall } from "react-icons/io5";

export default function Hero() {
  return (
    <section className="w-full flex h-[90vh] items-center justify-center overflow-hidden">


      {/* Foreground website content */}
      <div className="relative z-10 flex sm:w-8/12 mx-auto flex-col h-screen items-center justify-center sm:px-6 text-center text-white">
        <h1 className="text-1xl tracking-tight text-primary font-bold sm:text-lg">
          20 Years of Excellence in Event Decoration
        </h1>
        <p className="mt-4 sm:px-8 text-base font-bold leading-10 sm:leading-14 text-gray-200 sm:text-4xl max-sm:text-2xl">
          Where Every Celebration Becomes a Beautiful Memory
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="tel:+923125442264"
            className="flex border-2 border-primary items-center rounded-full bg-gray-950 px-5 py-3 text-sm font-semibold text-primary transition hover:bg-gray-900"
          >
            <IoCall className="mr-2 size-5 text-primary" />
            <span>CALL NOW</span>
          </a>
        </div>
      </div>


    </section>
  );
}