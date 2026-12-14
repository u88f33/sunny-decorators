import BGvideo from "@/components/BGvideo";
import LeftContent from "./LeftContent";
import RightContent from "./RightContent";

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