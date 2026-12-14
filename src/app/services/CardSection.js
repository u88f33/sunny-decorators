import Card from "@/components/services/Card";

export default function ImageContentCard() {
   return (
      <div aria-labelledby="cards-content-title" className="mt-6 px-4 md:px-8">
         <div className="mx-auto container">
            <h2 id="cards-content-title" className="sr-only font-semibold">Kestrel for every team</h2>
            <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
               <Card 
                  imageSrc={"/media/images/image_2.jpeg"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Catering Services"}
                  cardParagraph={"Async updates, recorded walkthroughs and a daily digest keep everyone moving without another call."}
               />
               <Card 
                  imageSrc={"/media/images/image_1.jpeg"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Catering Services"}
                  cardParagraph={"Async updates, recorded walkthroughs and a daily digest keep everyone moving without another call."}
               />
               <Card 
                  imageSrc={"/media/images/image_3.jpeg"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Catering Services"}
                  cardParagraph={"Async updates, recorded walkthroughs and a daily digest keep everyone moving without another call."}
               />
               <Card 
                  imageSrc={"/media/images/image_5.jpeg"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Catering Services"}
                  cardParagraph={"Async updates, recorded walkthroughs and a daily digest keep everyone moving without another call."}
               />
               <Card 
                  imageSrc={"/media/images/image_3.jpeg"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Catering Services"}
                  cardParagraph={"Async updates, recorded walkthroughs and a daily digest keep everyone moving without another call."}
               />
               <Card 
                  imageSrc={"/media/images/image_2.jpeg"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Catering Services"}
                  cardParagraph={"Async updates, recorded walkthroughs and a daily digest keep everyone moving without another call."}
               />
               <Card 
                  imageSrc={"/media/images/image_1.jpeg"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Catering Services"}
                  cardParagraph={"Async updates, recorded walkthroughs and a daily digest keep everyone moving without another call."}
               />
               <Card 
                  imageSrc={"/media/images/image_3.jpeg"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Catering Services"}
                  cardParagraph={"Async updates, recorded walkthroughs and a daily digest keep everyone moving without another call."}
               />

            </ul>
         </div>
      </div>
   );
}