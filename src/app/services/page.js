import BGvideo from "@/components/BGvideo";
import ImageContentCard from "@/components/services/CardSection";

function Page() {
    return (
        <div className="min-h-screen w-full">
            <div className="w-full h-[40vh]">
                <BGvideo classes={"w-full h-[40vh]"} />
            </div>
            <section className="min-h-[70vh] flex flex-col py-24 overflow-hidden bg-white dark:bg-black">
                <div className="mb-6 flex flex-col items-center">
                    <h1 className="font-heading tracking-wider text-6xl font-bold text-center text-black dark:text-white">Services</h1>
                    <span className="bg-primary w-50 h-[2] inline-block mt-3"></span>
                </div>
                <ImageContentCard />
            </section>
        </div>
    )
}

export default Page;