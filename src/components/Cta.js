export default function Cta() {
   return (
      <section aria-labelledby="cta-photo-title" className="bg-white px-4 py-16 md:px-8 md:py-24 dark:bg-neutral-950">

         <div className="mx-auto grid max-w-7xl overflow-hidden rounded-4xl bg-neutral-100 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] dark:bg-neutral-900 dark:ring-1 dark:ring-neutral-800">
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12 xl:p-14">
               <p className="font-mono text-xs tracking-widest text-neutral-600 uppercase dark:text-neutral-400">Halcyon for teams</p>
               <h2 id="cta-photo-title" className="mt-4 text-3xl font-semibold tracking-tight text-balance text-neutral-950 sm:text-4xl dark:text-neutral-50">Plan the quarter together, in one afternoon</h2>
               <p className="mt-4 max-w-xl text-lg/7 text-pretty text-neutral-600 dark:text-neutral-400">Halcyon puts goals, projects and weekly check-ins in one shared plan, so everyone can see what matters this quarter and who is on it.</p>
               <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a href="#" className="group inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 text-[15px] font-medium whitespace-nowrap text-white shadow-xs transition-colors duration-150 hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 active:translate-y-px motion-reduce:transition-none dark:bg-rose-500 dark:text-white dark:hover:bg-rose-400 dark:focus-visible:outline-rose-500">Get started free<svg className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
                  <a href="#" className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 text-[15px] font-medium whitespace-nowrap text-neutral-950 shadow-xs ring-1 ring-neutral-950/10 transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 active:translate-y-px motion-reduce:transition-none dark:bg-neutral-800 dark:text-neutral-50 dark:ring-neutral-700 dark:hover:bg-neutral-700 dark:focus-visible:outline-rose-500">Book a walkthrough</a>
               </div>
               <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                  <li className="flex items-center gap-2"><svg className="size-4 shrink-0 text-neutral-950 dark:text-neutral-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Free for up to 10 people</li>
                  <li className="flex items-center gap-2"><svg className="size-4 shrink-0 text-neutral-950 dark:text-neutral-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Set up in 15 minutes</li>
               </ul>
            </div>
            <div className="aspect-[3/2] overflow-hidden bg-neutral-200 sm:aspect-[2/1] lg:aspect-auto lg:min-h-112 dark:bg-neutral-800">
               <img src="https://readymadeui.com/team-image.webp" alt="Four colleagues laughing together around a table with a laptop, notes and small plants" className="size-full object-cover" />
            </div>
         </div>
         
      </section>
   );
}