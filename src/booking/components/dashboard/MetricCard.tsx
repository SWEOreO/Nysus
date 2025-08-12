
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const metricCardVariants = cva(
  "glass-card rounded-xl p-4 transition-all hover-scale",
  {
    variants: {
      variant: {
        default: "border-border/30",
        success: "border-dio-success/20",
        warning: "border-dio-warning/20",
        error: "border-dio-error/20",
        highlight: "border-dio-highlight/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface MetricCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof metricCardVariants> {
  title: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive?: boolean;
  };
  icon?: React.ReactNode;
  isLoading?: boolean;
}

export function MetricCard({
  className,
  variant,
  title,
  value,
  trend,
  icon,
  isLoading,
  ...props
}: MetricCardProps) {
  return (
    <div
      className={cn(metricCardVariants({ variant }), 
      "animate-fade-in", 
      className)}
      {...props}
    >
      <div className="flex justify-between items-start mb-1">
        <h3 className="metric-label">{title}</h3>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </div>
      
      {isLoading ? (
        <div className="h-8 w-24 bg-muted/30 animate-pulse rounded"></div>
      ) : (
        <div className="metric-value">{value}</div>
      )}
      
      {trend && (
        <div className="flex items-center mt-2">
          <div
            className={cn(
              "text-xs font-medium flex items-center gap-1 px-1.5 py-0.5 rounded",
              trend.isPositive
                ? "text-dio-success bg-dio-success/10"
                : "text-dio-error bg-dio-error/10"
            )}
          >
            {trend.isPositive ? "+" : "-"}
            {Math.abs(trend.value)}%
          </div>
          <span className="text-xs text-muted-foreground ml-1.5">vs. last month</span>
        </div>
      )}
    </div>
  );
}
