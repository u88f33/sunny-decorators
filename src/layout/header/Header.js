"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Header() {
   const [open, setOpen] = useState(false);
   const menuRef = useRef(null);
   const toggleRef = useRef(null);
   const closeRef = useRef(null);
   const opened = useRef(false);

   // One list for every width: pills in the capsule from md, a floating drawer below it.
   // Open, the drawer is a modal dialog: focus goes in, the page behind doesn't scroll, and closing returns focus.
   useEffect(() => {
      document.documentElement.classList.toggle("overflow-hidden", open);
      if (open) closeRef.current?.focus();
      else if (opened.current) toggleRef.current?.focus();
      opened.current = open || opened.current;
      if (!open) return undefined;
      // From md the links sit in the capsule, so an open drawer closes.
      const wide = window.matchMedia("(min-width: 48rem)");
      const onWide = () => {
         if (wide.matches) setOpen(false);
      };
      wide.addEventListener("change", onWide);
      return () => {
         wide.removeEventListener("change", onWide);
         document.documentElement.classList.remove("overflow-hidden");
      };
   }, [open]);

   const onKeyDown = (event) => {
      if (!open) return;
      if (event.key === "Escape") {
         event.preventDefault();
         setOpen(false);
      } else if (event.key === "Tab") {
         // Tab and Shift+Tab go round the drawer.
         const items = [...menuRef.current.querySelectorAll("a[href], button")];
         const first = items[0];
         const last = items[items.length - 1];
         if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
         } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
         }
      }
   };

   const dialog = open ? { role: "dialog", "aria-modal": "true", "aria-label": "Menu" } : {};

   return (
      <header className="sticky top-0 z-30 px-4 pt-4 md:px-8">


         <nav id="nav-capsule" aria-label="Main" onKeyDown={onKeyDown} className="mx-auto max-w-7xl">


            <div className="relative flex h-14 items-center gap-2 pr-2 pl-1 overflow-hidden rounded-full border border-primary">
               <Link href="/" className="mr-4 flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:focus-visible:outline-rose-500">
                    <Image
                        src="/logo/logo_without_bg.png"
                        alt="Logo image"
                        width={200}
                        height={200}
                        loading="eager"
                        className="w-35"
                    />
                </Link>
               

               <div ref={menuRef} id="nav-capsule-menu" data-open={open ? "" : undefined} {...dialog} className="max-md:fixed max-md:top-2 max-md:right-2 max-md:bottom-2 max-md:z-50 max-md:hidden max-md:w-[calc(100vw-1rem)] max-md:max-w-sm max-md:flex-col max-md:overflow-y-auto max-md:rounded-4xl max-md:bg-white max-md:shadow-2xl max-md:ring-1 max-md:ring-neutral-950/10 max-md:data-open:flex md:mx-auto md:flex dark:max-md:bg-neutral-900 dark:max-md:ring-neutral-800">
                  <div className="flex h-16 shrink-0 items-center justify-between pr-5 md:hidden">
                    <div>
                        <Image
                            src="/logo/logo_without_bg.png"
                            alt="Logo image"
                            width={200}
                            height={200}
                            loading="eager"
                            className="w-35"
                        />
                    </div>
                     <button ref={closeRef} type="button" id="nav-capsule-close" onClick={() => setOpen(false)} aria-label="Close menu" className="-mr-2 inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-neutral-950 transition-colors duration-150 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:text-neutral-50 dark:hover:bg-neutral-800 dark:focus-visible:outline-rose-500"><svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg></button>
                  </div>
                  <ul className="flex flex-col gap-1 px-3 pb-3 md:flex-row md:items-center md:p-0 max-md:mt-18">

                     <li>
                        <Link href="/" className="flex items-center font-medium 
                        transition-colors duration-150 max-md:px-3 
                        max-md:py-2.5 max-md:text-base max-md:text-neutral-950 
                        max-md:focus:bg-primary md:h-8 md:rounded-full md:px-3 md:text-sm 
                        md:whitespace-nowrap md:text-neutral-600 md:hover:bg-secondary 
                        md:hover:text-gray-950 dark:max-md:text-neutral-50 
                        dark:max-md:hover:bg-neutral-800 dark:md:text-neutral-400 
                        dark:md:hover:bg-secondary dark:md:hover:text-neutral-50
                        max-md:border-b max-md:border-b-primary"
                        onClick={ () => setOpen( prev => !prev ) }>
                        Home
                        </Link>
                    </li>

                     <li>
                        <Link href="/about" className="flex items-center font-medium 
                        transition-colors duration-150 max-md:px-3 
                        max-md:py-2.5 max-md:text-base max-md:text-neutral-950 
                        max-md:focus:bg-primary md:h-8 md:rounded-full md:px-3 md:text-sm 
                        md:whitespace-nowrap md:text-neutral-600 md:hover:bg-secondary 
                        md:hover:text-gray-950 dark:max-md:text-neutral-50 
                        dark:max-md:hover:bg-neutral-800 dark:md:text-neutral-400 
                        dark:md:hover:bg-secondary dark:md:hover:text-neutral-50
                        max-md:border-b max-md:border-b-primary"
                        onClick={ () => setOpen( prev => !prev ) }>
                        About
                        </Link>
                    </li>

                     <li>
                        <Link href="/services" className="flex items-center font-medium 
                        transition-colors duration-150 max-md:px-3 
                        max-md:py-2.5 max-md:text-base max-md:text-neutral-950 
                        max-md:focus:bg-primary md:h-8 md:rounded-full md:px-3 md:text-sm 
                        md:whitespace-nowrap md:text-neutral-600 md:hover:bg-secondary 
                        md:hover:text-gray-950 dark:max-md:text-neutral-50 
                        dark:max-md:hover:bg-neutral-800 dark:md:text-neutral-400 
                        dark:md:hover:bg-secondary dark:md:hover:text-neutral-50
                        max-md:border-b max-md:border-b-primary"
                        onClick={ () => setOpen( prev => !prev ) }>
                        Services
                        </Link>
                    </li>

                     <li>
                        <Link href="/gallery" className="flex items-center font-medium 
                        transition-colors duration-150 max-md:px-3 
                        max-md:py-2.5 max-md:text-base max-md:text-neutral-950 
                        max-md:focus:bg-primary md:h-8 md:rounded-full md:px-3 md:text-sm 
                        md:whitespace-nowrap md:text-neutral-600 md:hover:bg-secondary 
                        md:hover:text-gray-950 dark:max-md:text-neutral-50 
                        dark:max-md:hover:bg-neutral-800 dark:md:text-neutral-400 
                        dark:md:hover:bg-secondary dark:md:hover:text-neutral-50
                        max-md:border-b max-md:border-b-primary"
                        onClick={ () => setOpen( prev => !prev ) }>
                        Gallery
                        </Link>
                    </li>

                     <li>
                        <Link href="/contact" className="flex items-center font-medium 
                        transition-colors duration-150 max-md:px-3 
                        max-md:py-2.5 max-md:text-base max-md:text-neutral-950 
                        max-md:focus:bg-primary md:h-8 md:rounded-full md:px-3 md:text-sm 
                        md:whitespace-nowrap md:text-neutral-600 md:hover:bg-secondary 
                        md:hover:text-gray-950 dark:max-md:text-neutral-50 
                        dark:max-md:hover:bg-neutral-800 dark:md:text-neutral-400 
                        dark:md:hover:bg-secondary dark:md:hover:text-neutral-50
                        max-md:border-b max-md:border-b-primary"
                        onClick={ () => setOpen( prev => !prev ) }>
                        Contact
                        </Link>
                    </li>
                  </ul>
               </div>


               <Link href="/" className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-secondary px-4 text-sm font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#6d531c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d531c] max-md:ml-auto dark:bg-secondary dark:text-white dark:hover:bg-[#6d531c] dark:focus-visible:outline-[#6d531c]">
                Book your Event
                    <svg className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                </Link>
               <button ref={toggleRef} type="button" id="nav-capsule-toggle" onClick={() => setOpen(true)} aria-label="Menu" aria-expanded={open ? "true" : "false"} aria-controls="nav-capsule-menu" className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-950 transition-colors duration-150 hover:bg-neutral-950/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d531c] md:hidden dark:text-neutral-50 dark:hover:bg-neutral-800 dark:focus-visible:outline-[#6d531c]"><svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></svg></button>
            </div>


            <div id="nav-capsule-scrim" hidden={!open} onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-neutral-950/40 backdrop-blur-xs md:hidden"></div>
         </nav>


      </header>
   );
}