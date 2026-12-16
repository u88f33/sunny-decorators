import Image from "next/image";
import { IoIosArrowDroprightCircle } from "react-icons/io";

export default function RightContent() {
   return (
      <section aria-labelledby="cs-split-title" className="bg-white px-4 py-16 md:px-8 md:py-24 dark:bg-black">
         <div className="mx-auto grid container items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <figure className="max-sm:hidden">
               <div className="aspect-4/3 overflow-hidden rounded-4xl bg-neutral-100 dark:bg-neutral-800">
                  <Image
                        src="/media/images/image_1.jpeg" 
                        alt="People working on laptops along a long wooden table in a bright, plant-filled workspace" 
                        className="size-full object-cover"
                        width={600}
                        height={600}
                    />
               </div>
            </figure>

            <div className="max-w-[70ch]">
               <h2 id="cs-split-title" className="text-3xl font-semibold tracking-tight text-balance leading-12 text-neutral-950 sm:text-2xl dark:text-neutral-50">
                  WHY CHOOSE SUNNY DECORATORS?
               </h2>
               <div className="mt-6 text-base/7 text-neutral-600 dark:text-neutral-400">
                  <ul className="list-none space-y-8">

                     {/** Can be made component */}
                     <li>
                        <div className="flex items-center gap-4">
                           <div className="">
                              <IoIosArrowDroprightCircle className="text-primary text-6xl max-sm:hidden" />
                           </div>
                           <div className="w-full sm:w-9/12">
                              <h1 className="text-primary text-2xl font-bold mb-2">Over 25 Years of Experience</h1>
                              <p>
                                 With more than two decades of experience since 2000, we understand how to organize and decorate events with care, excellence, and professionalism.
                              </p>
                           </div>
                        </div>
                     </li>

                     <li>
                        <div className="flex items-center gap-4">
                           <div className="">
                              <IoIosArrowDroprightCircle className="text-primary text-6xl max-sm:hidden" />
                           </div>
                           <div className="w-full sm:w-9/12">
                              <h1 className="text-primary text-2xl font-bold mb-2">Complete Event Services</h1>
                              <p>
                                 From wedding and flower decorations to catering, lighting, and stage arrangements, we provide multiple event services under one roof.
                              </p>
                           </div>
                        </div>
                     </li>

                     <li>
                        <div className="flex items-center gap-4">
                           <div className="">
                              <IoIosArrowDroprightCircle className="text-primary text-6xl max-sm:hidden" />
                           </div>
                           <div className="wj-full sm:w-9/12">
                              <h1 className="text-primary text-2xl font-bold mb-2">Quality and Customer Satisfaction</h1>
                              <p>
                                 We focus on quality, attention to detail, and customer satisfaction to ensure every event reflects your vision and becomes a memorable experience.
                              </p>
                           </div>
                        </div>
                     </li>

                  </ul>
               </div>
            </div>
         </div>
      </section>
   );
}