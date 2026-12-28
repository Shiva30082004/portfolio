import Certificate from "./Certificate";
import udemyLogo from "../assets/logos/udemy-logo.png"
import azureLogo from "../assets/logos/azure-logo.png"

function CertificateList(){
    return (
        <div>
            <div className="font-space my-14">
                <p className="text-lg sm:text-xl mb-3 font-light tracking-widest">CERTIFICATES</p>
                <div className="flex flex-col">
                    <Certificate logo={udemyLogo} name="Backend Development with C# and .NET" year="2026"/>
                    <Certificate logo={udemyLogo} name="Full-Stack Web Development Bootcamp" year="2025"/>
                    <Certificate logo={azureLogo} name="AZ-900 : Microsoft Certified Azure Fundamentals" year="Exp. Jan`27" inProgress={1} />
                </div>
            </div>
            <hr />
        </div>
    )
}
export default CertificateList;