import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";

export default function Card({
    imageSrc,
    imageAlt,
    cardHeading,
    cardParagraph,
    colStart,
    ...props
}) {
    return (
        <li className={`@container ${colStart || ""}`} {...props}>
            <article className="flex h-full flex-col rounded-3xl bg-white shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">
                <div className="aspect-3/2 overflow-hidden rounded-t-3xl bg-neutral-100 dark:bg-neutral-800">
                    <Image 
                        src={ imageSrc } 
                        alt={ imageAlt }
                        width={600}
                        height={600}
                        className="size-full object-cover" 
                    />
                </div>
                <div className="flex flex-1 flex-col p-4 @3xs:p-5 @sm:p-6">
                    <h3 className="font-heading tracking-wider leading-8 mb-2 text-xl font-semibold text-neutral-950 @sm:text-lg dark:text-neutral-50">
                        { cardHeading }
                    </h3>
                    <p className="font-para mt-1.5 text-sm/6 text-neutral-600 @sm:text-[15px]/6 dark:text-neutral-400">
                        { cardParagraph }
                    </p>
                </div>
            </article>
        </li>
    );
}