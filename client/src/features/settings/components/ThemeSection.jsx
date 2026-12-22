import { useState, useContext } from "react";
import { ThemeContext } from "../../../context";
import ThemeOptionCard from "./ThemeOptionCard"

const themes = [
    { id: "light", label: "Light" },
    { id: "dark", label: "Dark" },
]

export default function ThemeSection() {
    const {theme, changeTheme} = useContext(ThemeContext)

    return (
         <section>
            <div className="border-b border-border py-3 px-5">
                <h1 className="font-medium">Theme</h1>
            </div>
            <div className="p-5">
                <h2 className="text-sm font-medium mb-3">Appearance</h2>
                {themes.map((t)=>(
                    <ThemeOptionCard theme={t} selected={theme == t.id} onSelect={()=>changeTheme(t.id)}/>
                ))}
            </div>
        </section>
    )
}