import LogoLoop from './LogoLoop';
import { DiMsqlServer, DiGoogleCloudPlatform } from "react-icons/di";
import { VscAzure } from "react-icons/vsc";
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiDotnet, SiCplusplus, SiHtml5, SiJavascript, SiGithubcopilot, SiDocker, SiGithubactions, SiVercel, SiPython, SiClaudecode, SiGithub, SiPandas, SiNumpy, SiMongodb } from 'react-icons/si';
import { PiFileCSharp } from "react-icons/pi";
import { IoLogoCss3 } from "react-icons/io5";


const techLogos = [
  { node: <SiHtml5 />, title: "HTML", href: "https://developer.mozilla.org/en-US/docs/Web/HTML", hoverColor: "#E34F26" },
  { node: <IoLogoCss3 />, title: "CSS", href: "https://developer.mozilla.org/en-US/docs/Web/CSS", hoverColor: "#1572B6" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", hoverColor: "#F7DF1E" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org", hoverColor: "#3178c6" },
  { node: <SiReact />, title: "React", href: "https://react.dev", hoverColor: "#61dafb" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com", hoverColor: "#38bdf8" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiCplusplus />, title: "C++", href: "https://cplusplus.com/", hoverColor: "#00599C" },
  { node: <SiDotnet />, title: "", href: "https://dotnet.microsoft.com/en-us/", hoverColor: "#512BD4" },
  { node: <PiFileCSharp />, title: "C#", href: "https://dotnet.microsoft.com/en-us/languages/csharp", hoverColor: "#512BD4" },
  { node: <DiMsqlServer />, title: "SQL Server", href: "https://www.microsoft.com/en-us/sql-server", hoverColor: "#CC2927" },  
  { node: <SiGithub />, title: "GitHub", href: "https://github.com/" },
  { node: <SiVercel />, title: "Vercel", href: "https://vercel.com/" },
  { node: <SiClaudecode />, title: "Claude Code", href: "https://claude.com/product/claude-code", hoverColor: "#D97757" },
  { node: <SiPython />, title: "Python", href: "https://www.python.org/", hoverColor: "#3776AB" },
  { node: <SiPandas />, title: "Pandas", href: "https://pandas.pydata.org/", hoverColor: "#150458" },
  { node: <SiNumpy  />, title: "NumPy", href: "https://numpy.org/", hoverColor: "#013243" },
  { node: <VscAzure />, title: "Azure", href: "https://azure.microsoft.com/en-us", hoverColor: "#0078D4" },
  { node: <DiGoogleCloudPlatform />, title: "Google Cloud Platform", href: "https://cloud.google.com/", hoverColor: "#4285F4" },
  { node: <SiDocker />, title: "Docker", href: "https://www.docker.com/", hoverColor: "#2496ED" },
  { node: <SiGithubactions />, title: "GitHub Actions", href: "https://github.com/features/actions", hoverColor: "#2088FF" },
  { node: <SiGithubcopilot />, title: "GitHub Copilot", href: "https://github.com/features/copilot" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com/docs/", hoverColor: "#47A248" },
];

function Skill() {
  return (
    <div style={{ position: 'relative', overflow: 'hidden' }} className='my-18 text-foreground-2'>
      <LogoLoop
        logos={techLogos}
        layout="line"
        bend={0.5}
        magnify={0}
        labels="inline"
        muted={0}
        speed={40}
        logoHeight={32}
      />
    </div>
  );
}
export default Skill;