
import React from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { BellIcon } from "@radix-ui/react-icons";
import { Button } from "./ui/button";
const NotificationSideBar = () => {
  return (
    <div>
      <Sheet>
        <SheetTrigger>
          <div className="border-2 p-2 rounded-md hover:bg-zinc-900">
            <BellIcon />
          </div>
        </SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Notifications</SheetTitle>
            <SheetDescription>ding</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default NotificationSideBar;

