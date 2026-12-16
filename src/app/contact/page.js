"use client";

import BGvideo from "@/components/BGvideo";
import { useEffect, useRef, useState } from "react";

const MAX = 2000;

export default function SplitContactSection() {
   return (

        <section className="min-h-screen w-full">
            <div className="w-full h-[40vh]">
                <BGvideo classes={"w-full h-[40vh]"} />
            </div>

            <div className="px-4 py-16 md:px-8 md:py-24 bg-white dark:bg-black">

                <div id="contact-split" aria-labelledby="contact-split-title" className="bg-white dark:bg-black">

                    <div className="mx-auto grid max-w-2xl gap-x-16 gap-y-12 lg:max-w-7xl lg:grid-cols-2 lg:grid-rows-[auto_1fr]">

                        <ul className="grid gap-8 sm:grid-cols-2 lg:col-start-2 lg:row-start-2 lg:grid-cols-1 lg:self-center xl:grid-cols-2">
                            <div className="col-span-2">
                                <p className="font-mono text-xs tracking-widest text-neutral-600 uppercase dark:text-neutral-400">Contact</p>
                                <h2 id="contact-split-title" className="font-heading mt-3 text-3xl font-semibold tracking-wider text-balance text-neutral-950 sm:text-4xl dark:text-neutral-50">Book your Event Now</h2>
                            </div>
                            <li className="flex gap-4 col-span-2">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50"><svg className="size-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" /></svg></span>
                                <div className="min-w-0 text-sm">
                                    <p className="font-heading text-lg font-bold text-wider text-neutral-950 dark:text-neutral-50">Phone</p>
                                    <p className="mt-1">
                                        <a href="tel:+923125442264" className="rounded-lg font-para font-medium text-neutral-950 tabular-nums underline decoration-neutral-950/20 underline-offset-4 transition-colors duration-150 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:text-neutral-50 dark:decoration-neutral-50/20 dark:focus-visible:outline-primary">
                                        +92 312 5442264
                                        </a>
                                    </p>                                    
                                </div>
                            </li>
                            <li className="flex gap-4 col-span-2">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50"><svg className="size-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg></span>
                                <div className="min-w-0 text-sm">
                                    <p className="font-heading text-lg font-bold text-wider text-neutral-950 dark:text-neutral-50">Address</p>
                                    <div className="mt-1 text-neutral-600 dark:text-neutral-50">
                                        <address className="not-italic"> Shop# 5, Golden Market, G-7/3, Islamabad, Pakistan</address>
                                    </div>
                                </div>
                            </li>
                        </ul>

                        <div className="rounded-4xl bg-neutral-100 h-full lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start dark:bg-neutral-900 dark:ring-1 dark:ring-neutral-800">
                            {/** Embed Google Maps*/}
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d695.6928917697686!2d73.07173710510179!3d33.71378051188758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf909c8a8ca7%3A0x4ad88d7e328d5253!2sGolden%20Market!5e1!3m2!1sen!2s!4v1797398103819!5m2!1sen!2s" 
                                style={{border: "0", width: "100%", height: "450px", "borderRadius": "20px"}}
                                allowFullScreen="" loading="lazy" 
                                referrerPolicy="strict-origin-when-cross-origin">
                            </iframe>
                        </div>

                    </div>
                </div>
            </div>

        </section>


   );
}