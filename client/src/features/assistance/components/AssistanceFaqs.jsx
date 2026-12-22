import { useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { IoMdClose } from "react-icons/io";
const questions = [
    {
        q: "How do I add a new employee?",
        a: "Go to Employees → Add Employee and fill out the required details.",
    },
    {
        q: "How can I edit team roles?",
        a: "Navigate to Administration → Team Roles to adjust permissions and titles." 
    },
    {
        q: "How do I use the calendar?",
        a: "The Calendar section lets you track events, deadlines, and holidays.",
    },
    {
        q: "Is my data saved?",
        a: "This demo stores data locally or mocks responses for portfolio purposes.",
    },
    {
        q: "How do I update my company information?",
        a: "Navigate to Administration → Company to edit company name, address, and branding details.",
    },
    {
        q: "Why do I see a blank screen?",
        a: "Try refreshing the page. If you're in development mode, check the console for errors.",
    },
]

export default function AssistanceFaqs() {
    const [currently, setCurrently] = useState(null)
    const [isEditOpen, setIsEditOpen] = useState(false)
    console.log(currently)
    return (
        <>
            <h2 className="text-lg font-medium ">Frequently Asked Questions</h2>
            <div className="flex flex-col gap-4 my-5">
                {questions.map((item, index) =>(
                    <div className=" text-base   ">
                        <div onClick={()=>{currently == index?setCurrently(null):setCurrently(index);}} className="flex justify-between bg-contrast_card items-center p-5 cursor-pointer">
                            <p>{item.q}</p>
                            {currently == index?<IoMdClose className="text-[1.3rem] cursor-pointer"/>:<IoMdAdd className="text-[1.3rem] cursor-pointer"/>}
                        </div>
                        <div className={`p-5 mt-[2px] bg-contrast_card ${currently != index&&"hidden"}`}>
                            <p>{item.a}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}