
import React from 'react'
import RagSideBar from '@/components/RagSideBar'
import RagConfigure from './RagConfigure'
import GeneralNavBar from '@/components/GeneralNavBar'


const Configure = ({ params }: { params: { projectId: number } }) => {
  // const params = useParams<{projectId:number}>()
  return (
    <div className=''>
      <div className=' sticky top-0 z-50s'>
      <GeneralNavBar />
      </div>
      
    <div className='flex flex-row w-screen'>
        <div className='w-80' >
            <RagSideBar selectedOption='configure' projectId={params.projectId}/>
        </div>
        <div className='w-6/12  mx-10 my-4'>
       
         <RagConfigure projectId={params.projectId}/>


            
        </div>
    </div>
    </div>
  )
}

export default Configure

