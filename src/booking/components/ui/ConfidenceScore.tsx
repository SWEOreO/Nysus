
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const confidenceScoreVariants = cva(
  "relative flex items-center justify-center font-medium rounded-full overflow-hidden",
  {
    variants: {
      size: {
        sm: "h-8 w-8 text-xs",
        md: "h-10 w-10 text-sm",
        lg: "h-14 w-14 text-base",
      },
      variant: {
        default: "",
        pulse: "animate-pulse-glow",
      },
    },
    defaultVariants: {
      size: "md",
      variant: "default",
    },
  }
);

interface ConfidenceScoreProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof confidenceScoreVariants> {
  value: number;
  animated?: boolean;
}

export function ConfidenceScore({
  className,
  size,
  variant,
  value,
  animated = true,
  ...props
}: ConfidenceScoreProps) {
  // Determine color based on score
  const getColor = (score: number) => {
    if (score >= 80) return "bg-dio-success text-white";
    if (score >= 60) return "bg-dio-chart2 text-white";
    if (score >= 40) return "bg-amber-500 text-white";
    if (score >= 20) return "bg-orange-500 text-white";
    return "bg-dio-error text-white";
  };

  const color = getColor(value);

  return (
    <div
      className={cn(
        confidenceScoreVariants({ size, variant }),
        color,
        className
      )}
      {...props}
    >
      {animated ? (
        <>
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
            <circle
              className="text-white/20"
              strokeWidth="6"
              stroke="currentColor"
              fill="transparent"
              r="42"
              cx="50"
              cy="50"
            />
            <circle
              className="text-white transition-all duration-700 ease-in-out"
              strokeWidth="6"
              strokeDasharray={264}
              strokeDashoffset={264 - (value / 100) * 264}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r="42"
              cx="50"
              cy="50"
            />
          </svg>
          <span className="relative z-10">{value}</span>
        </>
      ) : (
        value
      )}
    </div>
  );
}
