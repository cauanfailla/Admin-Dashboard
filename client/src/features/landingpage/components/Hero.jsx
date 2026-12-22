import LinkItem from "../../../components/LinkItem"
import { useUser } from "../../../context"
export default function Hero() {
    const {user} = useUser()
    return (
        <div className="px-8">
            <section className="w-full rounded-xl h-[560px] bg-[url('assets/img/imgHero.jpg')] bg-cover bg-center">
            <div className='w-[50%] h-[100%] flex flex-col justify-center px-5'>
                <h1 className='text-5xl text-shadow text-white'>Your command center for tracking progress</h1>
                <div className="text-[1.3rem] mt-7">
                    {user? <LinkItem to="/dashboard" title="Dashboard" variant="mark" size="px-6 py-2"/> : <LinkItem to="/register" title="Get Start" variant="mark" size="px-6 py-2"/>}
                </div>
            </div>
        </section>
        </div>
    )
}

