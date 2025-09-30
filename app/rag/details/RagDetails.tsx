"use client"

import React from 'react'
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from '@/components/ui/textarea'

const formSchema = z.object({
  name: z.string().min(2).max(50),
    description: z.string().min(50).max(200),
})

interface RagDetailsProps {

}

const RagDetails:React.FC<any>= ({handleRagCreate}) => {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
          name: "",
          description: "",
        },
      })
    
    function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    handleRagCreate(values)
    console.log(values)
    }
  return (
    <div className='w-full'>
    <Form {...form}>
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FormField
        control={form.control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Project Name</FormLabel>
            <FormControl>
              <Input placeholder="chatgpt" {...field} />
            </FormControl>
            <FormDescription>
              This is your Project name.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="description"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Description</FormLabel>
            <FormControl>
              {/* <Input placeholder="chatgpt" {...field} /> */}
              <Textarea placeholder="Tell us about your project, what it does, which project it belongs to...." {...field} />
            </FormControl>
            <FormDescription>
              This is your Project Description.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="flex flex-row justify-between">
      <Button className='w-full'  type="submit">Create</Button>
      </div>
      
    </form>
  </Form>
  </div>
  )
}

export default RagDetails

