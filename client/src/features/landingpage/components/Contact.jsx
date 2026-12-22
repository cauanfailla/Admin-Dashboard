import LinkItem from "../../../components/LinkItem"
export default function Localization() {
    return (
        <section className="relative flex flex-col items-center bg-sky-700 p-10 text-white w-full h-[450px] mt-28 mb-40">
            <div className="text-center w-[50%]">
                <h1 className="text-3xl font-bold">Contact Us</h1>
                <p>Convert messages from your favorite apps into actionable to-dos, so all your communication and tasks stay organized in one place</p>
            </div>
            <div className="absolute z-0 top-32 shadow-neutral-400 shadow-md  flex gap-x-2 justify-between bg-white p-10 text-black w-[85%] h-[350px] m-10 rounded-lg">
                <div className="w-[45%]">
                    <h1 className="text-xl">Quickly</h1>
                    <p className="text-neutral-600 mt-3">
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dignissimos, tempora facilis. Suscipit eos aut cupiditate dolorem vel! Ea, aliquid ut facilis aut suscipit animi odit mollitia cum explicabo expedita tempore!
                    </p>
                    <div className="mt-5">
                        <LinkItem to="/" title="Contact" variant="mark" size="px-5 py-2"/>
                    </div>
                </div>
                <img className="w-[50%] rounded-lg" src="/images/imgContact1.png" alt="" />
            </div>
        </section>
    )
}