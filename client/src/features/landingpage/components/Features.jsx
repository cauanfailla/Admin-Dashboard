import Carousel from "../../../components/Carousel"
import Feature from "./Feature"
export default function Features() {
    const features = [
        <Feature 
            titles={["TA", "TB", "TC", "TD"]}
            texts={["Keep your books more organized", "Walk you through the ins and outs of prioritizing focus", "Making meetings more productive", "Keep track of every important item"]}
        />,

        <Feature titles={["TE", "TF", "TH", "TG"]}/>,
        <Feature titles={["TI", "TV", "TP", "TW"]}/>,
        <Feature titles={["TN", "TU", "TY", "TZ"]}/>,
    ]
    return (
        <section className="w-full flex flex-col px-[180px] mt-[100px]">
            <Carousel allfeatures={features} btnstitles={["Principal", "Work", "Accessibility", "Support"]}/>
        </section>
    )
}