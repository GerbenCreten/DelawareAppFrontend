import React from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const ScrapMachine = ({ machineName, scrap, previousScrap, ...props }) => {
  const difference = scrap - previousScrap;
  // For scrap, negative change is positive (less scrap is good)
  const isPositive = difference <= 0;
  const percentChange = previousScrap ? Math.round((difference / previousScrap) * 100) : 0;

  return (
    <Card {...props}>
      <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
        <div data-cy={`scrap-header-${machineName.replace(/\s+/g, '-').toLowerCase()}`}>
          <CardTitle className="text-md font-medium">{machineName}</CardTitle>
          <CardDescription data-cy="scrap-description">Daily scrap</CardDescription>
        </div>
        <Trash2 className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <p className="text-3xl font-bold" data-cy="scrap-value">
            {scrap.toLocaleString()} scrap</p>
          <div className="flex items-center" data-cy="scrap-change-indicator">
            <Badge
              variant={isPositive ? "outline" : "outline"}
              className={cn(
                "flex gap-1 items-center",
                isPositive ? "text-green-600 border-green-600" : "text-red-600 border-red-600"
              )}
              data-cy={isPositive ? "positive-scrap-change" : "negative-scrap-change"}
            >
              {isPositive ? <ArrowDown className="h-4 w-4" /> : <ArrowUp className="h-4 w-4" />}
              <span>{Math.abs(percentChange)}%</span>
            </Badge>
            <span className="text-sm text-muted-foreground ml-2" data-cy="scrap-previous-period">from previous day</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ScrapMachine;