
import { cn } from "@/lib/utils";
import CountUp from "react-countup";


interface Stat {
  icon: string; // icon name as string
  label: string;
  value: number | string;
  description?: string;
  color?: string;
  prefix?: string;
  suffix?: string;
}

interface SectorStatsProps {
  stats: Stat[];
}

export function SectorStats({ stats }: SectorStatsProps) {
  return (
    <section className="bg-accent">
        <div className="max-w-6xl p-6  mx-auto">
            {/* make two column of header and sub-header */}
            <div className="flex flex-col-12 md:flex-row justify-between items-center">
                <div className="flex flex-col-12 gap-12 items-center">
                    <h2 className="text-3xl font-bold text-foreground mb-2">
                       Impact
                    </h2>
                    <p className="text-end md:text-lg text-muted-foreground ">
                    Transforming Lives Through Relief, Resilience, and Recovery
                    </p>
                </div>
                </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 py-8">
      {stats.map((stat, i) => {
        const isLastCol = (i + 1) % 4 === 0;
        const isLastRow = i >= stats.length - 4;
        return (
          <div
            key={i}
            className={cn(
              "flex flex-col items-start  p-6 relative",
              !isLastCol && "lg:border-r border-neutral-300",
              !isLastRow && "lg:border-b dark:border-neutral-400",
              stat.color ? `bg-${stat.color}-50` : "bg-mutted"
            )}
          >
           

            <h1 className="text-4xl font-extrabold text-primary mb-2">
              {typeof stat.value === "number" ? (
                <CountUp
                  end={stat.value}
                  duration={5.2}
                  separator="," 
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              ) : (
                stat.value
              )}
            </h1>

            <p className="text-sm font-bold">{stat.label}</p>

            {stat.description && (
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            )}
          </div>
        );
      })}
    </div>
    </div>
    </section>
  );
}
