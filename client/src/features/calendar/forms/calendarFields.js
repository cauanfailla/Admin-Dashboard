export const calendarFields = [
    {name: "title", id: "title", type: "text", variant: "calendar", label: "Title", required: true},
    {name: "start_date", id: "start_date", type: "date", variant: "calendar", required: true, label: "Start Date"},
    {name: "end_date", id: "end_date", type: "date", variant: "calendar", required: true, label: "End Date"},
]

export const calendarBtnsFields = [
    {title: "Close", variant: "secondary", size: "sm"},
    {title: "Add Event", variant: "primary", size: "sm"}
]