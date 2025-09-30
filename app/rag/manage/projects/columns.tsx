"use client"

import { ColumnDef } from "@tanstack/react-table"
import {Project} from '@/components/types/ProjectTypes'
// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
  id: string
  amount: number
  status: "pending" | "processing" | "success" | "failed"
  email: string
}

export const columns: ColumnDef<Project>[] = [
  {
    accessorKey: "name",
    header: "Chatbots",
  },
  {
    accessorKey: "app_id",
    header: "App Code",
  },
  {
    accessorKey: "timestamp",
    header: "Created At",
  },
]


