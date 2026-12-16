import BGvideo from "@/components/BGvideo";
import LeftContent from "@/components/about/LeftContent";
import RightContent from "@/components/about/RightContent";

function Page() {
    return (
        <>
            <div className="min-h-screen w-full">
                <div className="w-full h-[40vh]">
                    <BGvideo classes={"w-full h-[40vh]"} />
                </div>
                <LeftContent />
                <RightContent />
            </div>
        </>
    )
}

export default Page;