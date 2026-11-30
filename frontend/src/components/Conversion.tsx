import { useEffect, useState } from "react";
import { conversions } from "../data/data";

const Conversion = ({setSelectedConverter}:any) => {
    
    const [selected,setSelected] = useState(0)
    useEffect(()=>{
        setSelectedConverter(selected)
    },[selected])
  return (
    <>
        <div id="conversion" className='w-[20%] h-fit border dark:border-gray-800 dark:bg-gray-900 bg-gray-100 border-gray-200  rounded-xl p-1 '>
            <ul className="leading-8 flex flex-col gap-1">
                {conversions.map((c:string,i:number)=>(
                    <li key={i} onClick={()=>setSelected(i)} className={`rounded-xl text-center font-medium hover:text-white cursor-pointer select-none ${selected === i ? 'bg-violet-600 text-white hover:bg-violet-600':'hover:bg-violet-500'}`}>{c}</li>
                ))}
            </ul>
        </div>
    </>
  )
}

export default Conversion