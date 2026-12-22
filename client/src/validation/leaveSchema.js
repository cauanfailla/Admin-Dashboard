import { z } from "zod";

export const leaveSchema = z.object({
    start_date: z.iso.date(),
    end_date: z.iso.date(),
    type: z.enum(["Vacation", "Sick", "Personal"]),
    status: z.enum(["Open", "Close", "Pending"])
})