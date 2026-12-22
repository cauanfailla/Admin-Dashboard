import Button from "../../../components/Button"
import Input from "../../../components/Input"
import Modal from "../../../components/Modal"
import Form from "../../../components/form/Form"
import { assistanceFields } from "../forms/assistanceFields"
import { assistanceBtnsFields } from "../forms/assistanceFields"
export default function SendHelpModal({setIsContactOpen}) {
    const handleSendHelp = async ()=> {
        setIsContactOpen(false)
    }

    return (
        <Modal onClose={()=>setIsContactOpen(false)} variant="center" style_box="bg-card w-[40%] rounded-lg" >
            <div className="flex flex-col justify-center items-center flex-1 w-[100%]  rounded-lg  text-sm">
                <section className="border p-7 rounded-lg w-[100%] flex-1">
                    <h2 className="text-xl font-medium mb-4">Contact Support</h2>
                    <Form onSubmit={handleSendHelp} mode="create" >
                        {({register, isSubmitting})=>(
                            <>
                                <div className="flex flex-col w-full gap-4">
                                    {assistanceFields.map((f)=>(
                                        <div key={f.name} className="flex flex-col w-full text-sm gap-2">
                                            <Input {...register(f.name)} type={f.type} placeholder={f.placeholder} variant={f.variant} required={f.required} label={{text: f.label.text, show: f.label.show, labelStyle: "text-label"}}/>
                                        </div>
                                    ))}
                                    <div className="flex flex-col">
                                        <label htmlFor="" className="text-label text-sm mb-2 font-medium">Description</label>
                                        <textarea className=" text-sm  h-36 text-text placeholder:text-placeholder  bg-contrast_card rounded-lg px-3 py-3"  name="" id="" placeholder="Description"></textarea>
                                    </div>
                                </div>
                                <div className="flex justify-end mt-4 gap-3">
                                    <Button type="button" variant="secondary" size="md" onClick={()=>setIsContactOpen(false)}>Cancel</Button>
                                    <Button type="submit" variant="primary" size="md" disabled={isSubmitting} >{isSubmitting ? "Saving..." : "Send"}</Button>
                                </div>  
                                
                            </>
                        )} 
                       
                    </Form>

                </section>
            </div>      
        </Modal>
    )
}