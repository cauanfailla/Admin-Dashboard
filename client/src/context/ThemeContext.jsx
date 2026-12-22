import { useState, createContext, useEffect } from "react";

export const ThemeContext = createContext()

export default function ThemeProvider({children}) {
    const [theme, setTheme] = useState('light')

    const changeTheme = (t)=>{
        setTheme(t)
        document.documentElement.setAttribute("data-theme", t)
    }

    useEffect(() => {
        const saved = localStorage.getItem("theme") || "light";
        changeTheme(saved);
    }, []);

    useEffect(() => {
        localStorage.setItem("theme", theme);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{theme, changeTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}