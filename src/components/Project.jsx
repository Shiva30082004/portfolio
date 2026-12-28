import { FaExternalLinkAlt } from "react-icons/fa";

function Project({name, link, description, tools, hr=0}){
    return (
        <div>
            <div className="flex flex-col my-6 font-space">
                <div className="text-base sm:text-lg sm:mb-1.5">
                    <a  href={link}
                        target="_blank"
                        aria-label="Open GitHub Repo"
                        title="GitHub Repo"
                        className=" flex gap-2 group items-center cursor-pointer">
                        {name}
                        <FaExternalLinkAlt
                            className="size-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-foreground-hover"
                        />
                    </a>
                </div>
                <div className="text-foreground-2 mb-1 sm:mb-2.5 text-sm sm:text-[15px]">
                    <p>{description}</p>
                </div>
                <div className="text-foreground-2 sm:mb-1 text-xs sm:text-[13px] flex flex-wrap gap-y-2.5">
                    {
                        tools.map((tool) => (
                            <button className="bg-btn-background outline py-0.8 px-2 mr-1.5 sm:mr-3 rounded-sm">{tool}</button>
                        ))
                    }
                </div>
            </div>
            {hr ? "" : <hr />}
        </div>
    )
}
export default Project;