import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import { SlLocationPin } from "react-icons/sl";
import Link from 'next/link';

export default function LeftContent() {
   return (
      <section aria-labelledby="cs-split-title" className="bg-white px-4 py-16 md:px-8 md:py-24 dark:bg-black">
         <div className="mx-auto grid container items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="max-w-[60ch] max-sm:pl-2">
               <p className="font-mono text-xs tracking-widest text-neutral-600 uppercase dark:text-primary">About Sunny Decorators</p>
               <h2 id="cs-split-title" className="font-heading tracking-wider mt-3 text-3xl font-semibold leading-10 text-balance text-neutral-950 sm:text-4xl dark:text-neutral-50">
                  Crafting Beautiful Memories Since 2000
               </h2>
               <div className="font-para mt-6 text-base/7 text-neutral-600 dark:text-neutral-400">
                  <p>
                     Sunny Decorators is a trusted event decoration and catering 
                     service provider in Islamabad and Rawalpindi, delivering 
                     memorable experiences since 2000. We specialize in wedding 
                     decorations, catering services, lighting arrangements, flower 
                     decorations, and beautifully designed stage setups for every 
                     occasion.
                  </p>
                  <p>
                     From traditional wedding celebrations like Mehandi, Barat, 
                     and Walima to family gatherings, small parties, corporate 
                     events, and school, college, and university functions, we 
                     bring creativity, dedication, and attention to detail to 
                     every event.
                  </p>
                  <p>
                     Our goal is to transform your ideas into beautiful 
                     celebrations through quality services, elegant decorations, 
                     and professional arrangements. Whether you are planning an 
                     intimate gathering or a grand wedding celebration, Sunny 
                     Decorators is here to make your special moments unforgettable.
                  </p>
               </div>
               <Link 
                  href="/services" 
                  className="group/link mt-8 inline-flex items-center gap-2
                  text-sm font-medium border border-primary rounded-full py-2 px-4 whitespace-nowrap
                  text-primary focus-visible:outline-2 focus-visible:outline-offset-2
                  focus-visible:outline-primary dark:text-primary dark:focus-visible:outline-primary"
               >
                  Explore our Services
                  <FaArrowRight />
               </Link>
            </div>

            <figure>
               <div className="aspect-4/3 overflow-hidden rounded-4xl bg-neutral-100 dark:bg-neutral-800">
                  <Image
                        src="/media/images/about_section_image_2.jpg" 
                        alt="People working on laptops along a long wooden table in a bright, plant-filled workspace" 
                        className="size-full object-cover"
                        width={600}
                        height={600}
                    />
               </div>
               <figcaption className="mt-3 flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                  <SlLocationPin />
                  A Wedding ceremoney Arrangement in Islamabad
               </figcaption>
            </figure>
         </div>
      </section>
   );
}