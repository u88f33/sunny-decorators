import Cta from "@/components/Cta";
import Hero from "@/components/Hero";
import Image from "next/image";

export default function Home() {
  return (
    <>
      {
        /** 
         * A video is running in the background covering the whole screen.  
        */
      }
      <div className="absolute top-0 left-0 w-full h-screen -z-1000 pointer-events-none">
        <video
          className="w-full h-full object-cover"
          src="/media/videos/hero_section_video.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Dark scrim so foreground text stays readable */}
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/** Hero Section */}
      <Hero />
      <Cta />
    </>
  );
}
