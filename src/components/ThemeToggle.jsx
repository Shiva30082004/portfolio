import { useState, useEffect } from "react";
import { CiLight, CiDark } from "react-icons/ci";

function ThemeToggle(){

    // useState to store darkMode - True/False
    let [darkMode, setDarkMode] = useState(() => {

        // check local storage
        const savedTheme = localStorage.getItem("theme");

        // if value is stored in local storage, return that
        if (savedTheme){
            return savedTheme === "dark";
        }

        // else return the system default theme
        return window.matchMedia(
            "(prefers-color-scheme:dark)"
        ).matches;
    });
    
    // useEffect runs everytime darkMode changes
    useEffect(() => {

        // document.documentElement accesses the root <html> element of the webpage.
        // classList.toggle("dark", darkMode) adds the dark class if darkMode is true and removes it if false.
        document.documentElement.classList.toggle("dark", darkMode);

        // store in local storage
        localStorage.setItem(
            "theme",
            darkMode ? "dark" : "light"
        );

    }, [darkMode]);

    let handleClick = () => {
        setDarkMode(prev => !prev);
    }

    return(
        <button onClick={handleClick} 
                className="text-2xl cursor-pointer"
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
            {darkMode ? <CiLight /> : <CiDark />}
        </button>
    )
}
export default ThemeToggle;