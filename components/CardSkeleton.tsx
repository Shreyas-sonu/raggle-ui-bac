
import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const CardSkeleton = () => {
  return (
    <div className="flex flex-col space-y-3 m-4 p-4">
      <Skeleton className="h-[125px] w-[350px] rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[350px]" />
        <Skeleton className="h-4 w-[250px]" />
      </div>
    </div>
  );
};

export default CardSkeleton;

