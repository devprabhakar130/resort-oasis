import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'gold';
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon: Icon,
  description,
  trend,
  variant = 'default',
}) => {
  return (
    <div className={cn(
      "relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1",
      variant === 'default' && "bg-card shadow-card border border-border",
      variant === 'primary' && "luxury-gradient text-primary-foreground shadow-luxury",
      variant === 'gold' && "gold-gradient text-white shadow-gold",
    )}>
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
        <div className="w-full h-full rounded-full bg-current transform translate-x-8 -translate-y-8" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div>
            <p className={cn(
              "text-sm font-medium",
              variant === 'default' ? "text-muted-foreground" : "opacity-90"
            )}>
              {title}
            </p>
            <h3 className="mt-2 text-3xl font-bold font-serif">{value}</h3>
            {description && (
              <p className={cn(
                "mt-1 text-sm",
                variant === 'default' ? "text-muted-foreground" : "opacity-75"
              )}>
                {description}
              </p>
            )}
            {trend && (
              <p className={cn(
                "mt-2 text-sm font-medium flex items-center gap-1",
                trend.isPositive ? "text-emerald-500" : "text-destructive"
              )}>
                {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
              </p>
            )}
          </div>
          <div className={cn(
            "p-3 rounded-xl",
            variant === 'default' && "bg-primary/10",
            variant === 'primary' && "bg-white/20",
            variant === 'gold' && "bg-white/20",
          )}>
            <Icon className={cn(
              "w-6 h-6",
              variant === 'default' && "text-primary"
            )} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
