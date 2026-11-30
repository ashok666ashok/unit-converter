
import { useState } from 'react'
import Conversion from './Conversion'
import ConverterForm from './ConverterForm'

const Main = () => {
  const [selectedConverter,setSelectedConverter] = useState(0);
  
  return (
    <>
        <div id="main" className='h-svh dark:bg-black bg-white flex justify-center '>
            <div id="container" className='w-[70%] flex gap-1 justify-center dark:text-white text-black mt-5'>
                <Conversion setSelectedConverter = {setSelectedConverter}/>
                <ConverterForm selectedConverter={selectedConverter}/>
            </div>
        </div>
    </>
  )
}

export default Main