import { PiCopyrightLight } from "react-icons/pi";

function Footer(){
    return (
        <div className="flex flex-row justify-between items-center text-foreground-2 text-xs sm:text-sm mt-4 font-thin">
            <p>shivbhavsar03@gmail.com</p>
            <p className="flex gap-1 items-center font-thin"><PiCopyrightLight /> 2026 | All right reserved</p>
        </div>
    )
}
export default Footer;