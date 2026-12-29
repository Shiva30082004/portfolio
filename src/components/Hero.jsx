import { IoIosMail } from "react-icons/io";
import { FaLinkedin, FaFileAlt } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
// import { GoDot } from "react-icons/go";
import ThemeToggle from "./ThemeToggle";

function Hero(){
    return (
        <>
        <div className="flex flex-col font-space mb-24">
            <div className="flex justify-between items-center mb-4">
                <div className="flex flex-col">
                    <h1 className="text-3xl sm:text-4xl mb-1.5">Shiv Bhavsar</h1>
                    <p className="text-sm sm:text-base font-thin text-foreground-2">Chicago, IL</p>
                </div>
                <div className="text-xl text-foreground-2 transition duration-300 ease-in-out hover:scale-115 hover:text-foreground-hover">
                    <ThemeToggle />
                </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                <div>
                    <p className="flex flex-row items-center gap-1 sm:gap-2 text-sm sm:text-base">Software Engineer &nbsp; • &nbsp; AI/ML Engineer &nbsp; • &nbsp; Full Stack Developer</p>
                </div>
                <div className="flex gap-3 items-center text-lg text-foreground-2">
                    <a  href="mailto:shivbhavsar03@gmail.com"
                        aria-label="Send email"
                        title="Email Shiv"
                        className="transition duration-300 ease-in-out hover:scale-115 hover:text-foreground-hover"
                    >
                        <IoIosMail  className="text-xl"/>
                    </a>
                    <a  href="https://www.linkedin.com/in/shivbhavsar/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        title="LinkedIn"
                        className="transition duration-300 ease-in-out hover:scale-115 hover:text-foreground-hover"
                    >
                        <FaLinkedin />
                    </a>
                    <a  href="https://github.com/Shiva30082004"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        title="GitHub"
                        className="transition duration-300 ease-in-out hover:scale-115 hover:text-foreground-hover"
                    >
                        <FaGithub />
                    </a>
                    <a  href="/Bhavsar.Shiv.2.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Resume"
                        title="Resume"
                        className="transition duration-300 ease-in-out hover:scale-115 hover:text-foreground-hover"
                    >
                        <FaFileAlt />
                    </a>
                </div>
            </div>
        </div>
        <hr />
        </>
    )
}
export default Hero;

// to arrange two boxes horizontal (side by side) -> outer div = flex/flex-row (flex is by default flex-row)
// to arrange two boxes vertical (stack) -> outer div = flex-col