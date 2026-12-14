import BGvideo from "@/components/BGvideo";
import Cta from "@/components/Cta";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <BGvideo classes={"w-full h-screen"}  />
      {/** Hero Section */}
      <Hero />
      <Cta />
    </>
  );
}
