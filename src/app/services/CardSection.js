import Card from "@/components/services/Card";

export default function ImageContentCard() {
   return (
      <div aria-labelledby="cards-content-title" className="mt-6 px-4 md:px-8">
         <div className="mx-auto container">
            <h2 id="cards-content-title" className="sr-only font-semibold">Kestrel for every team</h2>
            <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
               <Card 
                  imageSrc={"/media/images/wedding_decoration.webp"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Wedding Decorations"}
                  cardParagraph={"Make your special day unforgettable with elegant wedding decorations, beautiful themes, and creative arrangements for Mehandi, Barat, and Walima ceremonies."}
               />
               <Card 
                  imageSrc={"/media/images/corporate_events.webp"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Corporate and Educational Events"}
                  cardParagraph={"We provide professional event decoration services for corporate functions, school events, college functions, and university events in Islamabad and Rawalpindi."}
               />
               <Card 
                  imageSrc={"/media/images/family_gatherings.webp"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Family Gatherings & Small Party Decorations"}
                  cardParagraph={"Make Family Gatherings and Small Parties more memorable with creative party decorations, attractive themes, and beautifully arranged event spaces."}
               />
               <Card 
                  imageSrc={"/media/images/catering_services.webp"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Catering Services"}
                  cardParagraph={"Make every occasion special with our professional catering services, offering delicious food and quality arrangements for weddings, parties, and corporate events."}
               />
               <Card 
                  imageSrc={"/media/images/stage_decoration.webp"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Stage Decorations"}
                  cardParagraph={"Create a beautiful focal point for your event with professionally designed stage decorations, customized backdrops, and elegant setups for every occasion."}
                  colStart={"xl:col-start-2"}
               />
               <Card 
                  imageSrc={"/media/images/flowers_decoration.webp"}
                  imageAlt={"Catering Services"}
                  cardHeading={"Flower Decorations"}
                  cardParagraph={"Add beauty and elegance to your celebrations with stunning fresh and artificial flower decorations, beautifully arranged to create a memorable atmosphere."}
               />

            </ul>
         </div>
      </div>
   );
}