
import React from 'react'
import Link from 'next/link'
import {NavBar,MainBlock, FeaturesBlock,Footer,CreateChatBotBlock} from './comp'
const page = () => {
  return (
    <div>
    <NavBar />
    <div className='mx-40'>
    <MainBlock />
    <FeaturesBlock />
    <CreateChatBotBlock />
    </div>
    <div className='mx-10'></div>
    
    <Footer />
      
  </div>
  )
}

export default page

