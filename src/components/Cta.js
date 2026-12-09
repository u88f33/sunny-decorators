import Image from "next/image";
import Link from "next/link";

export default function Cta() {
   return (
      <section aria-labelledby="cta-photo-title" className="bg-white px-4 py-16 md:px-8 md:py-24 dark:bg-black">

         <div className="mx-auto grid max-w-7xl overflow-hidden rounded-4xl bg-neutral-100 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] dark:bg-neutral-900 dark:ring-1 dark:ring-neutral-800">
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12 xl:p-14">
               <p className="font-mono text-xs tracking-widest text-neutral-600 uppercase dark:text-neutral-400">
                  20 Years of Excellence in Event Decoration
               </p>
               <h2 id="cta-photo-title" className="mt-4 text-2xl font-semibold tracking-tight text-balance text-neutral-950 sm:text-2xl dark:text-primary">
                  Making Your Special Moments Truly Unforgettable
               </h2>
               <p className="mt-4 max-w-xl text-lg/7 text-pretty text-neutral-600 dark:text-neutral-400">
               From beautiful wedding decorations to elegant family gatherings 
               and professional school and university events, Sunny Decorators 
               brings creativity, quality, and perfection to every occasion.
               </p>
               <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <Link
                     href="/services" 
                     className="group inline-flex h-11 cursor-pointer items-center 
                     justify-center gap-2 rounded-full bg-neutral-100 px-5 text-[15px] 
                     font-medium whitespace-nowrap text-primary shadow-xs transition-colors 
                     duration-150 hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 
                     focus-visible:outline-rose-600 active:translate-y-px 
                     motion-reduce:transition-none dark:bg-neutral-900 dark:text-primary 
                     dark:hover:bg-primary dark:focus-visible:outline-primary
                     dark:hover:text-neutral-900 border border-primary">
                        Get started free
                        <svg className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                  </Link>
               </div>
            </div>
            <div className="aspect-3/2 overflow-hidden bg-neutral-200 sm:aspect-2/1 lg:aspect-auto lg:min-h-112 dark:bg-neutral-800">
               <Image 
                  src="/media/images/home_section.jpg" 
                  alt="Four colleagues laughing together around a table with a laptop, notes and small plants" className="size-full object-cover"
                  width={600}
                  height={600}
               />
            </div>
         </div>

      </section>
   );
}