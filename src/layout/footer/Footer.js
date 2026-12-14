import Link from "next/link";
import Image from 'next/image';
import { FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Footer() {
   return (
      <footer aria-labelledby="ft-simple-title" className="border-t border-neutral-200 bg-white pr-4 md:px-8 dark:border-neutral-800 dark:bg-neutral-950">
         <h2 id="ft-simple-title" className="sr-only font-semibold">Footer</h2>
         <div className="container px-8 mx-auto">
            <div className="flex flex-col items-center gap-6 py-10 md:flex-row md:items-center md:justify-between">
               <Link href="#" className="flex shrink-0 items-center gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:focus-visible:outline-rose-500">
                  <div className="overflow-hidden w-70 min-h-30">
                     <Image 
                        src="/logo/logo_without_bg.png"
                        alt="Footer Logo"
                        width={600}
                        height={600}
                        className="w-full h-40 object-contain -translate-x-9.5"
                     /> 
                  </div>
               </Link>

               <nav aria-label="Footer">
                  <ul className="flex flex-wrap gap-x-6 gap-y-3">
                     <li><Link href="/" className="rounded-lg text-sm text-neutral-600 transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-secondary">Home</Link></li>
                     <li><Link href="/about" className="rounded-lg text-sm text-neutral-600 transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-secondary">About</Link></li>
                     <li><Link href="/services" className="rounded-lg text-sm text-neutral-600 transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-secondary">Services</Link></li>
                     <li><Link href="/contact" className="rounded-lg text-sm text-neutral-600 transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-secondary">Contact</Link></li>
                  </ul>
               </nav>
            </div>
            <div className="flex flex-col gap-4 border-t border-neutral-200 py-6 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-center dark:border-neutral-800 dark:text-neutral-400">
               <ul className="-ml-2 flex items-center justify-center gap-1 sm:-mr-2 sm:ml-0">
                <li>
                    <Link href="#Facebook" aria-label="Lumora on X" className="inline-flex size-8 items-center justify-center rounded-2xl text-neutral-600 transition-colors duration-150 hover:bg-blue-800 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-50 dark:focus-visible:outline-secondary">
                        <FaFacebookF className={"text-white size-5"} />
                    </Link>
                </li>
                <li>
                    <Link href="#Instagram" aria-label="Lumora on X" className="inline-flex size-8 items-center justify-center rounded-2xl text-neutral-600 transition-colors duration-150 hover:bg-blue-800 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-50 dark:focus-visible:outline-secondary">
                        <FaInstagram className={"text-white size-5"} />
                    </Link>
                </li>
               </ul>
            </div>
         </div>
      </footer>
   );
}