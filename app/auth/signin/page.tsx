"use client"

import React from 'react'
import { useState } from 'react';
import { signIn } from 'next-auth/react';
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
import { Slider } from "@/components/ui/slider"
import { Textarea } from '../../../components/ui/textarea'
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const formSchema = z.object({
  username: z.string().min(2).max(50),
  password: z.string().min(3).max(50),
})

const SignIn = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: ""
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    
    const username = values.username;
    const password = values.password; 
    const result:any = await signIn('credentials',
      {redirect:false,...values});
    // console.log('Signin successful',result)
    if (result?.ok) {
      console.log('Signin successful',result)
      router.push('/rag/manage/projects')
    } else {
      alert('Signin failed: ' + result.error);
    }
  }
  return (
    <div className='fixed w-screen flex flex-row justify-center min-h-screen items-center'>
    <div className='w-6/12'>
      <Card>
        <CardHeader>
          <CardTitle>SignIn</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input placeholder="username" {...field} />
                    </FormControl>
                    <FormDescription>
                      This is your Agent name.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input placeholder="********" {...field} />
                    </FormControl>
                   
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit">Submit</Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter>
          <CardDescription className='hover:cursor-pointer'>
            Forgot Password?
          </CardDescription>
          
        </CardFooter>
      </Card>

    </div>
    </div>
  )
}

export default SignIn

