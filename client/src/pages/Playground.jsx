export default function Playground() {
    const names = ["that", "this", "box", "eat", "ate"]
    names.sort()
    console.log(names)
    return (
        <>
           <div className="flex justify-center w-full gap-5">
                           <ProfileCard/>
                           <GeneralCard/>
                       </div>



                       
        </>
    )
}