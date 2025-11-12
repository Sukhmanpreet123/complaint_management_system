import React from 'react'; // Add this line at the top of your file
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export const StatsCard = ({ title, value, icon: Icon, variant = 'default', trend }) => {
  const variantClasses = {
    default: 'bg-card',
    success: 'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900',
    warning: 'bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-950 dark:to-yellow-900',
    danger: 'bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900',
  };

  const iconClasses = {
    default: 'text-primary',
    success: 'text-green-600 dark:text-green-400',
    warning: 'text-yellow-600 dark:text-yellow-400',
    danger: 'text-red-600 dark:text-red-400',
  };

  return (
    <Card className={cn('transition-all hover:shadow-lg', variantClasses[variant])}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold mt-2">{value}</p>
            {trend && (
              <p className={cn('text-xs mt-2', trend.isPositive ? 'text-green-600' : 'text-red-600')}>
                {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}% from last month
              </p>
            )}
          </div>
          <div className={cn('p-3 rounded-lg bg-background/50', iconClasses[variant])}>
            <Icon className="h-8 w-8" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
