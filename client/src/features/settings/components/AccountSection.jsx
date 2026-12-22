import { accountFields } from "../forms/accountFields"
import { accountBtnsFields } from "../forms/accountFields"
import { updateUser } from "../services"
import { useUser } from "../../../context"
import Button from "../../../components/Button"
import Form from "../../../components/form/Form"
import Input from "../../../components/Input"

export default function AccountSection() {
    const  {accessToken, setAccessToken, logout, user} = useUser()
    const formattedUser = {}
    formattedUser['name'] = user?.name
    formattedUser['email'] = user?.email
    const handleUpdate = async (data)=>{
        const result = await updateUser(data, {accessToken, setAccessToken, logout})
    }
    return (
        <section className="flex-1 flex flex-col h-full">
            <div className="border-b border-border py-3 px-5">
                <h1 className="font-medium">Account</h1>
            </div>
            
            <div className="gap-5 space-y-4 flex-1 flex flex-col p-5 ">
                <Form initialData={formattedUser} onSubmit={handleUpdate} mode="update">
                    {({register, formData}) => ( 
                        <>
                            <div className="flex flex-col w-full gap-3">
                                <div className="flex flex-col w-fit  text-sm gap-2">
                                    <Input {...register("name")} type="text" placeholder="Name" variant="settings" required={true} label={{text: "Name", show: true, labelStyle: "text-label"}}/>
                                </div>
                                <div className="flex flex-col w-fit text-sm gap-2">
                                    <Input {...register("email")} type="email" placeholder="Email" variant="settings" required={true} label={{text: "Email", show: true, labelStyle: "text-label"}}/>
                                </div>
                                <p className="text-sm font-medium mb-1">Password</p>
                                <Button variant="secondary" size="sm" className="font-normal w-fit text-[0.8rem]">Add password</Button>
                            </div>
                        </>

                    )}
                </Form>
                <div className="flex flex-col mt-1 gap-1 w-[100%] ">
                    <p className="font-medium text-sm">Delete account</p>
                    <p className="text-neutral text-sm">Once you delete your account, the action is permanent</p>
                    
                    <button className="border-[1px]  w-fit border-sky-600 text-sm text-sky-700 px-2 py-1 rounded-md">Delete account</button>
                </div>
            </div>
        </section>
        
    )
}