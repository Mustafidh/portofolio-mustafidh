
import {
    SiPhp,
    SiJavascript,
    SiTypescript,
    SiPython,
    SiMysql,
    SiSqlite,
    SiHtml5,
    SiCss,
    SiCodeigniter,
    SiLaravel,
    SiReact,
    SiTailwindcss,
    SiBootstrap,
} from "react-icons/si";

interface SkillCardProps {
    name: string;
    category: string;
    index?: number;
}

const skillConfig: Record<
    string,
    {
        icon: React.ElementType;
        color: string;
    }
> = {
    PHP: {
        icon: SiPhp,
        color: "#777BB4",
    },
    JavaScript: {
        icon: SiJavascript,
        color: "#D6B900",
    },
    TypeScript: {
        icon: SiTypescript,
        color: "#3178C6",
    },
    Python: {
        icon: SiPython,
        color: "#3776AB",
    },
    SQL: {
        icon: SiMysql,
        color: "#4479A1",
    },
    HTML5: {
        icon: SiHtml5,
        color: "#E34F26",
    },
    CSS3: {
        icon: SiCss,
        color: "#1572B6",
    },
    "CodeIgniter 3": {
        icon: SiCodeigniter,
        color: "#EF4223",
    },
    Laravel: {
        icon: SiLaravel,
        color: "#FF2D20",
    },
    "React.js": {
        icon: SiReact,
        color: "#149ECA",
    },
    "Tailwind CSS": {
        icon: SiTailwindcss,
        color: "#06B6D4",
    },
    Bootstrap: {
        icon: SiBootstrap,
        color: "#7952B3",
    },
    MySQL: {
        icon: SiMysql,
        color: "#4479A1",
    },
    SQLite: {
        icon: SiSqlite,
        color: "#003B57",
    },
};

export default function SkillCard({
    name,
    category,
    index = 1,
}: SkillCardProps) {
    const skill = skillConfig[name];
    const Icon = skill?.icon;
    const brandColor = skill?.color ?? "#18181B";

    return (
        <div
            className="
                group relative min-h-[175px] overflow-hidden
                rounded-2xl border border-transparent p-6
                transition-all duration-500 ease-out
                hover:-translate-y-1
                hover:border-gray-200
                hover:bg-white
                hover:shadow-xl hover:shadow-gray-200/50
            "
            style={{
                backgroundColor: brandColor,
            }}
        >
            {/* Decorative Circle */}
            <div
                className="
                    absolute -right-10 -top-10
                    h-32 w-32 rounded-full
                    border border-white/20
                    transition-all duration-700
                    group-hover:scale-150
                    group-hover:border-gray-200
                "
            />

            <div className="relative flex h-full flex-col justify-between">

                {/* Header */}
                <div className="flex items-start justify-between">

                    {Icon && (
                        <Icon
                            className="
                                text-3xl text-white
                                transition-transform duration-500
                                group-hover:scale-110
                            "
                        />
                    )}

                    <span
                        className="
                            font-mono text-[10px]
                            tracking-[0.2em] text-white/70
                        "
                    >
                        TECH / {String(index).padStart(2, "0")}
                    </span>
                </div>

                {/* Skill Information */}
                <div className="mt-8">
                    <h3
                        className="
                            text-xl font-bold tracking-tight
                            text-white
                        "
                    >
                        {name}
                    </h3>

                    <p className="mt-1 text-sm text-white/80">
                        {category}
                    </p>
                </div>

                {/* Bottom Accent */}
                <div
                    className="
                        mt-6 h-[2px] w-8 bg-white/70
                        transition-all duration-500
                        group-hover:w-full
                        group-hover:bg-white
                    "
                />
            </div>
        </div>
    );
}
