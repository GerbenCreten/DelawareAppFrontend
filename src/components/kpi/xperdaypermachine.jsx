import React from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const XPerDayPerMachine = ({ machinename, amountProduced, previousAmount, ...props }) => {
  const difference = amountProduced - previousAmount;
  const isPositive = difference >= 0;
  const percentChange = previousAmount ? Math.round((difference / previousAmount) * 100) : 0;

  return (
    <Card {...props}>
      <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
        <div data-cy={`machine-header-${machinename.replace(/\s+/g, '-').toLowerCase()}`}>
          <CardTitle className="text-md font-medium">{machinename}</CardTitle>
          <CardDescription data-cy="production-description">Daily production</CardDescription>
        </div>
        <Package className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <p className="text-3xl font-bold" data-cy="amount-produced">
            {amountProduced.toLocaleString()} unit{amountProduced !== 1 ? 's' : ''}
          </p>
          <div className="flex items-center" data-cy="change-indicator">
            <Badge
              variant={isPositive ? "outline" : "outline"}
              className={cn(
                "flex gap-1 items-center",
                isPositive ? "text-green-600 border-green-600" : "text-red-600 border-red-600"
              )}
              data-cy={isPositive ? "positive-change" : "negative-change"}
            >
              {isPositive ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
              <span>{Math.abs(percentChange)}%</span>
            </Badge>
            <span className="text-sm text-muted-foreground ml-2" data-cy="previous-period">from previous day</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default XPerDayPerMachine;