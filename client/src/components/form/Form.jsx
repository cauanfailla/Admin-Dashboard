import { useState, useEffect } from "react"

export default function Form({mode = "create", initialData = {}, onSubmit, children, schema, ...props}) {
    const [formData, setFormData] = useState(()=> initialData ?? {})
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    
    useEffect(() => {
        if (mode !== "update") return;
        if (!initialData) return;
        setFormData(initialData ?? {})
        setErrors({});
    }, [initialData, mode])

    const register = (name) => ({
        name, id: name, value: formData?.[name] ?? "", 
        onChange: (e) => setFormData((p)=> ({...p, [name]: e.target.value})),
        error: errors?.[name]?._errors?.[0]
    })

    const handleSubmit = async (e)=>{
        e.preventDefault()
        setSubmitError("");

        if(schema) {
            const result = schema.safeParse(formData)
            if (!result.success) {
                console.log(result)
                setErrors(result.error.format())
                return
            }
        }
        setErrors({})
        try {
            setIsSubmitting(true);
            await onSubmit(formData)
        } catch (err) {
            setSubmitError(err?.message || "Something went wrong")
        } finally {
            setIsSubmitting(false);
        }
        
    }

    return (
        <form onSubmit={handleSubmit} {...props}>
            {children({register, formData, errors, isSubmitting, submitError})}
        </form>
    )
}