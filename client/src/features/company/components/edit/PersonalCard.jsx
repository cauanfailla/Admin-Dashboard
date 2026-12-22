import Card from "../../../../components/dashboard/Card"
import Input from "../../../../components/Input"

export default function PersonalCard({register}) {
    return (
        <Card className="w-[60%] flex-auto p-7">
            <fieldset>
                <legend className="text-lg font-medium">Personal Information</legend>
                <div className="flex w-full gap-5 mt-3">
                    <div className="flex flex-col w-full text-sm gap-2">
                        <Input {...register("name")} type="text" placeholder="Name" variant="employee" required={true} label={{text: "Name", show: true, labelStyle: "text-label"}}/>
                    </div>
                    <div className="flex flex-col w-full text-sm gap-2">
                        <Input {...register("email")} type="email"  placeholder="Email" variant="employee" required={true} label={{text: "Email", show: true, labelStyle: "text-label"}} />
                    </div>
                </div>
                <div>
                    <div className="flex flex-col w-full text-sm gap-2 mt-4">
                        <Input {...register("address")} type="text" placeholder="Address" variant="employee" required={true} label={{text: "Address", show: true, labelStyle: "text-label"}} />
                    </div>
                </div>
                <div className="flex w-full gap-5 mt-4">
                    <div className="flex flex-col w-full text-sm gap-2">
                        <Input {...register("industry")} type="text" placeholder="Industry" variant="employee" required={true} label={{text: "Industry", show: true, labelStyle: "text-label"}} />
                    </div>
                    <div className="flex flex-col w-full text-sm gap-2">
                        <Input {...register("phone")} type="text" placeholder="Phone Number" variant="employee" required={true} label={{text: "Phone Number", show: true, labelStyle: "text-label"}} />
                    </div>
                </div>
            </fieldset>
        </Card> 
    )
}