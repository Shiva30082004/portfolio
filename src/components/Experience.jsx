import inlandLogo from "../assets/logos/inland-logo.jpg";
import go2codLogo from "../assets/logos/go2cod-logo.jpg";

function Experience(){
    return (
        <div className="font-space mt-20">
            <p className="text-lg sm:text-xl mb-8 font-light tracking-widest">EXPERIENCE</p>
            <div className="flex flex-col">

                <div className="flex justify-start items-center gap-7 mb-12">
                    <div>
                        <img src={inlandLogo} className="size-14 shrink-0 rounded-sm"/>
                    </div>
                    <div className="flex flex-col flex-1">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                            <h1 className="text-base sm:text-lg sm:mb-1">Software Engineer Intern</h1>
                            <p className="text-foreground-2 text-xs sm:text-sm">May 2026 - Aug 2026</p>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                            <p className="text-foreground-2 sm:mb-1 text-sm sm:text-base">Inland Real Estate Group of Companies</p>
                            <p className="text-foreground-2 text-xs sm:text-sm">Oak Brook, IL</p>
                        </div>
                    </div>
                </div>

                <div className="flex justify-start items-center gap-7 mb-12">
                    <div>
                        <img src={go2codLogo} className="size-14 shrink-0 rounded-sm"/>
                    </div>
                    <div className="flex flex-col flex-1">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                            <h1 className="text-base sm:text-lg sm:mb-1">Python Programming Intern</h1>
                            <p className="text-foreground-2 text-xs sm:text-sm">Nov 2024 - Dec 2024</p>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                            <p className="text-foreground-2 sm:mb-1 text-sm sm:text-base">Go2Cod</p>
                            <p className="text-foreground-2 text-xs sm:text-sm">Remote</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Experience;