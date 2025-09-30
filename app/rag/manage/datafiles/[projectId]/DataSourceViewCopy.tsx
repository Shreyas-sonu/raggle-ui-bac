"use client"

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useAxiosInterceptor, axiosInstance } from "@/lib/axiosInstance";
import { loadProjects } from "@/lib/services/projects";
import { loadDataFiles, deleteDataFile } from "@/lib/services/datafiles";
import { convertSize } from "@/lib/services/utils";
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { CheckIcon, Cross1Icon } from "@radix-ui/react-icons";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { DataFileProps } from "@/components/types/DatafilesTypes";
import { Project } from "@/components/types/ProjectTypes";

const columns: ColumnDef<DataFileProps>[] = [
  { accessorKey: "filename", header: "Name" },
  { accessorKey: "type", header: "File Type" },
  { accessorKey: "size", header: "Size (MB)" },
  {
    accessorKey: "processed",
    header: "Processed",
    cell: ({ row }) => (
      row.original.processed ? (
        <Badge className="bg-lime-500"><CheckIcon className="text-white mr-2" />True</Badge>
      ) : (
        <Badge className="bg-orange-500"><Cross1Icon className="text-white mr-2" />False</Badge>
      )
    ),
  },
  { accessorKey: "timestamp", header: "Uploaded At" },
];

const DataTable = ({ columns, data, onDelete }: { columns: ColumnDef<DataFileProps>[]; data: DataFileProps[]; onDelete: (id: number) => void }) => {
  const { toast } = useToast();
  const router = useRouter();
  const { data: session } = useSession<any>();

  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });

  const handleDeleteDataFile = async (row: DataFileProps) => {
    try {
      await deleteDataFile(session,row.id);
      toast({ title: "Message", description: `File ${row.filename} has been deleted successfully` });
      onDelete(row.id);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <TableHead key={header.id}>{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}</TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map(row => (
              <TableRow key={row.id} className="hover:cursor-pointer">
                {row.getVisibleCells().map(cell => (
                  <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                ))}
                <TableCell>
                  <Button variant="outline" onClick={() => handleDeleteDataFile(row.original)}><Cross1Icon /></Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">No results.</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

const DataFilesTableCopy = ({ projectId }: { projectId: number }) => {
  useAxiosInterceptor();
  const { data: session } = useSession<any>();
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [datafiles, setDataFiles] = useState<DataFileProps[]>([]);

  useEffect(() => {
    if (!session) return;
    loadProjects(session).then(setProjects).catch(console.log);
  }, [session]);

  useEffect(() => {
    if (!projects.length) return;
    setSelectedProject(projects.find(project => project.id === projectId) || null);
  }, [projects]);

  useEffect(() => {
    if (!selectedProject) return;
    loadDataFiles(session, projectId).then(setDataFiles).catch(console.log);
  }, [selectedProject]);

  const handleDelete = (id: number) => {
    setDataFiles(prev => prev.filter(file => file.id !== id));
  };

  return <DataTable columns={columns} data={datafiles} onDelete={handleDelete} />;
};

export default DataFilesTableCopy;


