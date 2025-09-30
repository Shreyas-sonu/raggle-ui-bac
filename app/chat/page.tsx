"use client"

import NavBar from '@/components/NavBar'
import SideBar from '@/components/SideBar'
import ChatWindow from '@/components/ChatWindow'
import { useState } from 'react'
import { useSession } from "next-auth/react"
import { useRouter } from 'next/navigation'
const Chat = () => {
  const [selectedOption, setSelectedOption] = useState<string>('')
  const { data: session, status } = useSession()
  const router = useRouter()
  console.log("session",session)
  console.log("status",status)

  if (status === 'unauthenticated'){
    router.push('/auth/signin')
  }
  return (
    <div className='fixed inset-0 flex'>
       <div className='flex h-full max-w-full flex-1 flex-row'>
        <div className='w-80'><SideBar selectedOption={selectedOption} setSelectedOption={setSelectedOption} /></div>
        <div className='grow'>
            {/* <div><NavBar /></div> */}
            <ChatWindow />

        </div>
        
    </div>
    </div>
   
  )
}

export default Chat

