import {
  SiReact,
  SiTypescript,
  SiAngular,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiDocker,
  SiPython,
  SiD3,
  SiGooglecloud,
  SiUbiquiti,
  SiLinux,
  SiMysql,
  SiTailwindcss,
  SiMongodb,
  SiWebrtc,
  SiVuedotjs,
  SiLaravel,
  SiGooglemaps,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { Cloud, Database, Lock, BarChart3, Code2 } from "lucide-react";

interface TechBadgeProps {
  name: string;
  size?: "sm" | "md";
}

export function getTechIcon(techName: string, iconSize = "w-3.5 h-3.5") {
  const norm = techName.toLowerCase();
  const cls = `${iconSize} shrink-0`;

  if (norm.includes("react") && norm.includes("node")) {
    return (
      <span className="inline-flex items-center gap-1 shrink-0">
        <SiReact className={`${cls} text-[#61DAFB]`} />
        <SiNodedotjs className={`${cls} text-[#539E43]`} />
      </span>
    );
  }
  if (norm.includes("react")) {
    return <SiReact className={`${cls} text-[#61DAFB]`} />;
  }
  if (norm.includes("typescript")) {
    return <SiTypescript className={`${cls} text-[#3178C6]`} />;
  }
  if (norm.includes("angular")) {
    return <SiAngular className={`${cls} text-[#F43F5E]`} />;
  }
  if (norm.includes("vue")) {
    return <SiVuedotjs className={`${cls} text-[#42B883]`} />;
  }
  if (norm.includes("laravel")) {
    return <SiLaravel className={`${cls} text-[#FF2D20]`} />;
  }
  if (norm.includes("php")) {
    return <SiPhp className={`${cls} text-[#8993BE]`} />;
  }
  if (norm.includes("node")) {
    return <SiNodedotjs className={`${cls} text-[#539E43]`} />;
  }
  if (norm.includes("postgres")) {
    return <SiPostgresql className={`${cls} text-[#60A5FA]`} />;
  }
  if (norm.includes("mysql")) {
    return <SiMysql className={`${cls} text-[#38BDF8]`} />;
  }
  if (norm.includes("mongo")) {
    return <SiMongodb className={`${cls} text-[#47A248]`} />;
  }
  if (norm.includes("sql") || norm.includes("database") || norm.includes("nosql")) {
    return <Database className={`${cls} text-blue-400`} />;
  }
  if (norm.includes("docker")) {
    return <SiDocker className={`${cls} text-[#2496ED]`} />;
  }
  if (norm.includes("tailwind")) {
    return <SiTailwindcss className={`${cls} text-[#38BDF8]`} />;
  }
  if (norm.includes("webrtc")) {
    return <SiWebrtc className={`${cls} text-[#34D399]`} />;
  }
  if (norm.includes("google maps") || norm.includes("maps")) {
    return <SiGooglemaps className={`${cls} text-[#34A853]`} />;
  }
  if (norm.includes("python")) {
    return <SiPython className={`${cls} text-[#FFD43B]`} />;
  }
  if (norm.includes("d3") || norm.includes("recharts")) {
    return <SiD3 className={`${cls} text-[#F9A03C]`} />;
  }
  if (norm.includes("analítica") || norm.includes("datos")) {
    return <BarChart3 className={`${cls} text-blue-400`} />;
  }
  if (norm.includes("aws") && norm.includes("gcp")) {
    return (
      <span className="inline-flex items-center gap-1 shrink-0">
        <FaAws className={`${cls} text-[#FF9900]`} />
        <SiGooglecloud className={`${cls} text-[#4285F4]`} />
      </span>
    );
  }
  if (norm.includes("aws")) {
    return <FaAws className={`${cls} text-[#FF9900]`} />;
  }
  if (norm.includes("gcp") || norm.includes("google cloud")) {
    return <SiGooglecloud className={`${cls} text-[#4285F4]`} />;
  }
  if (norm.includes("ubiquiti") || norm.includes("unifi")) {
    return <SiUbiquiti className={`${cls} text-[#38BDF8]`} />;
  }
  if (norm.includes("ubuntu") || norm.includes("debian") || norm.includes("linux")) {
    return <SiLinux className={`${cls} text-[#FBBF24]`} />;
  }
  if (norm.includes("vpn") || norm.includes("ipsec")) {
    return <Lock className={`${cls} text-emerald-400`} />;
  }
  if (norm.includes("cloud")) {
    return <Cloud className={`${cls} text-sky-400`} />;
  }

  return <Code2 className={`${cls} text-blue-400`} />;
}

export default function TechBadge({ name, size = "md" }: TechBadgeProps) {
  const padding = size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs";
  const iconSize = size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-200 font-medium whitespace-nowrap hover:border-blue-500/40 transition-colors ${padding}`}
    >
      {getTechIcon(name, iconSize)}
      <span>{name}</span>
    </span>
  );
}
