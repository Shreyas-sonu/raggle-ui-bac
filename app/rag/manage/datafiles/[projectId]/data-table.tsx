"use client"

import { useRouter } from "next/navigation"
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Cross1Icon } from "@radix-ui/react-icons"
import { deleteDataFile } from "@/lib/services/datafiles"
import { useSession } from "next-auth/react"
import { DataFileProps } from "@/components/types/DatafilesTypes"
import { useToast } from "@/components/ui/use-toast"
interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
}

export function DataTable<TData, TValue>({columns,data,}: DataTableProps<TData, TValue>) {
  //check session
  const { toast } = useToast()
  const { data: session } = useSession();
  const router = useRouter()
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })
  const handleDeleteDataFile = async (row:any) => {
    try {
      const res:DataFileProps = await deleteDataFile(session,row.id)
      toast({
        title: "Message",
        description: `File ${res.filename} has been deleted successfully`,
      })
    } catch (err) {
      console.log(err)
    }
  }
  const handleRowClick = (row: any) => {
    return
    console.log(row)
    router.push(`/rag/manage/configure/${row.id}`)
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                className="hover:cursor-pointer"
                onClick={()=>handleRowClick(row.original)}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
                 <TableCell key={4}>
                    <Button variant="outline" onClick={()=>handleDeleteDataFile(row.original)}><Cross1Icon /></Button>
                  </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}

