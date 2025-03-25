import React from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Helper function to convert seconds to hh:mm:ss format
const formatTimeHHMMSS = (timeInSeconds) => {
  // Input is already in seconds, no need to multiply
  const totalSeconds = Math.round(timeInSeconds);
  
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

const DowntimeMachine = ({ machineName, downtime, previousDowntime, ...props }) => {
  const difference = downtime - previousDowntime;
  // For downtime, negative change is positive (less downtime is good)
  const isPositive = difference <= 0;
  const percentChange = previousDowntime ? Math.round((difference / previousDowntime) * 100) : 0;

  return (
    <Card {...props}>
      <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
        <div data-cy={`downtime-header-${machineName.replace(/\s+/g, '-').toLowerCase()}`}>
          <CardTitle className="text-md font-medium">{machineName}</CardTitle>
          <CardDescription data-cy="downtime-description">Daily downtime</CardDescription>
        </div>
        <AlertTriangle className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <p className="text-3xl font-bold" data-cy="downtime-value">
            {formatTimeHHMMSS(downtime)}
          </p>
          <div className="flex items-center" data-cy="downtime-change-indicator">
            <Badge
              variant={isPositive ? "outline" : "outline"}
              className={cn(
                "flex gap-1 items-center",
                isPositive ? "text-green-600 border-green-600" : "text-red-600 border-red-600"
              )}
              data-cy={isPositive ? "positive-downtime-change" : "negative-downtime-change"}
            >
              {isPositive ? <ArrowDown className="h-4 w-4" /> : <ArrowUp className="h-4 w-4" />}
              <span>{Math.abs(percentChange)}%</span>
            </Badge>
            <span className="text-sm text-muted-foreground ml-2" data-cy="downtime-previous-period">from previous day</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DowntimeMachine;