function Certificate({logo, name, year, inProgress=0}){
    return (
        <div className={`flex justify-start items-center gap-7 my-6 font-space ${inProgress ? "opacity-50" : "opacity-100"}`}>
            <img src={logo} className="size-14 shrink-0 rounded-sm"/>
            <div className="flex flex-col flex-1 sm:flex-row sm:justify-between sm:items-center">
                <p className="text-base sm:text-lg sm:mb-1">{name}</p>
                <p className="text-foreground-2 text-xs sm:text-sm">{year}</p>
            </div>
        </div>
    )
}
export default Certificate;