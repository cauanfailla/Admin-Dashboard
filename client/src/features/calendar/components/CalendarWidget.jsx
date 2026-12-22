import { useState } from "react"
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import "../../../fullcalendar.css"
import Modal from "../../../components/Modal";
import Form from "../../../components/form/Form";
import { calendarFields } from "../forms/calendarFields";
import { calendarBtnsFields } from "../forms/calendarFields";

export default function FullCalendarWidget() {
    const [isOpen, setIsOpen] = useState(false)
    const [event, setEvent] = useState([
        { title: "Leave - John", date: "2025-12-05" },
        { title: "Hire - Mary", date: "2025-12-10" },
    ])
    function handleEvent(data) {
        setIsOpen(false)
        setEvent(ev => [...ev, {title: data.title, date: data.start_date}])
    }

    return (
        <>
            <div className="h-[600px] md:h-[100vh] calendar-container w-full">
                <FullCalendar
                    height="100%"
                    plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                    initialView="dayGridMonth"
                    headerToolbar={{
                        left: "prev,next today",
                        center: "title",
                        right: "dayGridMonth,timeGridWeek,timeGridDay"
                    }}
                    events={event}
                    editable={true}
                    selectable={true}
                    dateClick={()=>setIsOpen(true)}
                />
            </div>
            {isOpen&&
                <Modal variant="center" onClose={()=>setIsOpen(false)} style_box="w-[48%] bg-card  p-10 rounded-xl">
                    <h1 className="mb-3 font-semibold text-lg text-text">Add an Event</h1>
                    <Form fields={calendarFields} btns={calendarBtnsFields} onSubmit={handleEvent} variant="calendar"/>
                </Modal>
            }
        </>
        
    )
}