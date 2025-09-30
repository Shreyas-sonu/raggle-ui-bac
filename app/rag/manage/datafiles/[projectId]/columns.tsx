"use client"

import { ColumnDef } from "@tanstack/react-table"
import { CheckIcon,Cross1Icon } from "@radix-ui/react-icons"
import { Badge } from "@/components/ui/badge"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
import { DataFileProps} from "@/components/types/DatafilesTypes"

export const columns: ColumnDef<DataFileProps>[] = [
  {
    accessorKey: "filename",
    header: "Name",
  },
  {
    accessorKey: "type",
    header: "File Type",
  },
  {
    accessorKey: "size",
    header: "Size (MB)",
  },
  {
    accessorKey: "processed",
    header: "Processed",
    cell: ({ row }) => (
      row.original.processed ? (
        <Badge className="bg-lime-500"><CheckIcon className="text-white mr-2" />True</Badge> // Icon for processed items
      ) : (
        <Badge className="bg-orange-500"><Cross1Icon className="text-white mr-2" />False</Badge>
      )
    ),

  },
  {
      accessorKey: "timestamp",
      header: "Uploaded At",
  },

]


