"use client"

import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { useState } from "react";
import Link from "next/link";
const sideBarConstans = {
  MANAGE: "manage",
  CREATE: "create",
  DASHBOARD: "dashboard",
};

export function Sidebar(props: any) {
  return (
    <div className={cn("pb-12")}>
      <div className="space-y-4 py-2 border-r-2 min-h-screen">
        <div className="px-4 py-2">
          <h2 className="mb-2 px-2 text-3xl font-bold tracking-tight">
            AI-KAP
          </h2>
          <div className="space-y-1 py-2">
            <Link href="/rag/new">
              <Button
                variant={
                  props.selectedOption == sideBarConstans.CREATE
                    ? "secondary"
                    : "ghost"
                }
                size="sm"
                className="w-full justify-start"
              >
                Create
              </Button>
            </Link>
            <Link href="/rag/manage/projects">
              <Button
                variant={
                  props.selectedOption == sideBarConstans.MANAGE
                    ? "secondary"
                    : "ghost"
                }
                size="sm"
                className="w-full justify-start"
              >
                Manage
              </Button>
            </Link>
            <Link href="/rag/dashboard">
              <Button
                variant={
                  props.selectedOption == sideBarConstans.DASHBOARD
                    ? "secondary"
                    : "ghost"
                }
                size="sm"
                className="w-full justify-start"
              >
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;

