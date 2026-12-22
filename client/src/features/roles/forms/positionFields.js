export const positionFields = [
    {name: "name", id: "name", type: "text", variant: "role",  required: true, placeholder: "Title", label: {text: "Title", show: true}},
    {name: "department_id", id: "department_id", type: "select", required: true, variant:"primary", label: {text: "Department", show: true}, optionsKey: "departments"},
]

export const positionBtnsCreateFields = [
    {title: "Cancel", type: "button", variant: "secondary", size: "md"},
    {title: "Add position", type: "submit", variant: "primary", size: "md"}
]

export const positionBtnsFields = [
    {title: {create: "Cancel", update: "Cancel"}, type: "button", variant: "secondary", size: "md"},
    {title: {create: "Add position", update: "Update"}, type: "submit", variant: "primary", size: "md"}
]