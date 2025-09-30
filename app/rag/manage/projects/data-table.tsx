"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAxiosInterceptor, axiosInstance } from "@/lib/axiosInstance";
import { useSession } from "next-auth/react";
import { useToast } from "@/components/ui/use-toast";
import {
  ColumnDef,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  DotsHorizontalIcon,
  ImageIcon,
  PlusCircledIcon,
} from "@radix-ui/react-icons";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import CardSkeleton from "@/components/CardSkeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import RagDetails from "../../details/RagDetails";
import { SkeletonCard } from '@/components/SkeletonCard'


interface NewRagProps {
  name: string;
  description: string;
  owner_id: number;
}

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const router = useRouter();
  const { toast } = useToast();
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  useAxiosInterceptor();
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleRagCreate = async (newRag: NewRagProps) => {
    setLoading(true);
    newRag.owner_id = session?.user?.id;
    console.log(newRag);
    try {
      const res = await axiosInstance.post("/projects", newRag);
      console.log("shit",res)
      toast({
        title: `Project ${newRag.name} created successfully`,
        description: `App code: ${res.data.app_id}`,
      });
      setTimeout(() => {
        // Redirect to the desired page
        router.push(`/rag/manage/configure/${res.data.id}`);
      }, 1000); // 1000 milliseconds = 1 second
      console.log(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCardClick = (row: any) => {
    console.log(row);
    router.push(`/rag/manage/configure/${row.id}`);
  };

  const handleEmptyCardClick = async () => {
    try {
      const response = await fetch("/api/your-endpoint", { method: "POST" });
      const result = await response.json();
      console.log("Empty card clicked:", result);
    } catch (error) {
      console.error("Error clicking empty card:", error);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Empty Card */}
      {table.getRowModel().rows?.length ? (
        <Dialog>
          <DialogTrigger asChild>
            <div
              className="relative border border-dashed border-gray-300 rounded-md p-6 shadow hover:cursor-pointer flex flex-col items-center transition-colors duration-200 hover:border-black bg-blue-600"
            
            >
              <div className="rounded-full bg-blue-500 p-4 mt-12">
                <PlusCircledIcon className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-center text-xl font-bold mb-12 text-white">
                New Chatbot
              </h4>
            </div>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <div>
            {loading && <div className='my-10 '><SkeletonCard/></div>}
        {!loading && <div className='my-10 '><RagDetails handleRagCreate={handleRagCreate}/></div>}
      
            </div>
          </DialogContent>
        </Dialog>
      ) : (
        <div className="col-span-full text-center p-4">
          <div className="flex flex-row flex-wrap">
            {[...Array(3)].map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        </div>
      )}

      {table.getRowModel().rows?.length ? (
        table.getRowModel().rows.map((row) => (
          <div
            key={row.id}
            className="relative border border-gray-300 rounded-md p-6 shadow hover:cursor-pointer flex flex-col items-center transition-colors duration-200 hover:border-black"
            onClick={() => handleCardClick(row.original)}
          >
            {/* Radix UI Dropdown Menu (3 dots icon) */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button className="absolute top-2 right-2 p-1 hover:bg-gray-100 transition-colors duration-200">
                  <DotsHorizontalIcon className="w-6 h-6 text-gray-400 hover:text-gray-600" />
                </button>
              </DropdownMenu.Trigger>

              <DropdownMenu.Portal>
                <DropdownMenu.Content className="bg-white rounded-md shadow p-2">
                  <DropdownMenu.Item
                    onClick={() => console.log("Option 1 clicked")}
                  >
                    Option 1
                  </DropdownMenu.Item>
                  <DropdownMenu.Item
                    onClick={() => console.log("Option 2 clicked")}
                  >
                    Option 2
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>

            {/* Sample Image - circular icon */}
            <div className="rounded-full bg-gray-200 p-4 mt-12">
              <ImageIcon className="w-6 h-6 text-gray-400" />
            </div>

            {/* Display Name (assuming it's the first cell) */}
            <h4 className="text-center text-xl font-bold mb-12">
              {row.getVisibleCells()[0].getValue()}
            </h4>
          </div>
        ))
      ) : (
        <div className="col-span-full text-center p-4">
          <div className="flex flex-row flex-wrap">
            {[...Array(10)].map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


