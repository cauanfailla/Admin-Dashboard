import Card from "../../../../components/dashboard/Card"
import { CiUser } from "react-icons/ci";
import { AiOutlinePicture } from "react-icons/ai";

export default function PictureCard({mode}) {
    return (
        <Card className="w-[40%] h-fit flex-auto p-7">
            <h1 className="text-lg font-medium">Image</h1>
            <div className="flex flex-col justify-center mt-4 items-center gap-3">
                <div className="flex items-center border-[1px] border-border py-4 px-4 rounded-full w-fit bg-contrast_card">
                    {mode == "update" ? <CiUser size={60}/> : <AiOutlinePicture size={60}/> }
                </div>
                <button className="bg-primary text-sm mt-2 text-white font-medium px-3 py-2 rounded-lg">Upload Image</button>
            </div>
        </Card>
    )
}