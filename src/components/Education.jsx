import uiucLogo from "../assets/logos/uiuc-logo.png";

function Education() {
    return (
        <div className="font-space my-14">
            <p className="text-lg sm:text-xl mb-8 font-light tracking-widest">EDUCATION</p>
            <div className="flex justify-start items-center gap-7">
                <div >
                    <img src={uiucLogo} className="size-14 sm:size-15 shrink-0 rounded-sm"/>
                </div>
                <div className="flex flex-col flex-1">
                    <div className="text-base sm:text-lg mb-1">
                        <h1>University of Illinois Urbana Champaign</h1>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-start sm:gap-6 text-foreground-2 mb-1 text-sm sm:text-base">
                        <p>B.S. in Computer Science</p>
                        <p>Minor: Business</p>
                    </div>
                    <div className="text-foreground-2 text-xs sm:text-sm">
                        <p>Coursework:&nbsp; Machine Learning, Data Mgmt. in Cloud, Algorithms &amp; Models, System Programming</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Education;