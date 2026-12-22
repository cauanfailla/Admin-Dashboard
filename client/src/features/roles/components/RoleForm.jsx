import Button from "../../../components/Button";
import Form from "../../../components/form/Form";
import Input from "../../../components/Input";

export default function RoleForm({ fields, mode = "create", initialData={}, onCreate, onUpdate, onCancel, schema, options = {}}) {
    const handleSubmit = (data) => {
        if (mode === "update")  return onUpdate?.(data);
        return onCreate?.(data);
    }
    
    return (
        <Form onSubmit={handleSubmit} schema={schema} initialData={mode === "update" && initialData} mode={mode}>
            {({register, isSubmitting, submitError}) => (  
                <>
                    <div className="flex flex-col w-full gap-4">
                        {fields.map((f)=>(
                            <div key={f.name} className="flex flex-col w-full text-sm gap-2">
                                <Input {...register(f.name)} type={f.type} placeholder={f.placeholder} variant={f.variant} required={f.required} label={{text: f.label.text, show: f.label.show, labelStyle: "text-label"}} options={f.optionsKey && options[f.optionsKey]}/>
                            </div>
                        ))}
                        <div className="flex flex-col">
                            <label htmlFor="" className="text-label text-sm mb-2 font-medium">Description</label>
                            <textarea className=" text-sm  h-40 text-text placeholder:text-placeholder  bg-contrast_card rounded-lg px-3 py-3"  name="" id="" value={mode === "update"?"[Description]":""} placeholder="Description"></textarea>
                        </div>
                    </div>
                    <div className="flex justify-end mt-4 gap-3">
                        <Button type="button" variant="secondary" size="md" onClick={onCancel}>Cancel</Button>
                        <Button type="submit" variant="primary" size="md" disabled={isSubmitting} >{isSubmitting ? "Saving..." : mode === "update" ? "Save" : "Create"}</Button>
                    </div>  
                </>
            )}
        </Form>
    )
}