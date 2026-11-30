import { useEffect, useState } from "react";
import { units, conversions } from "../data/data"

// It's best practice to define an interface for your props
interface UnitListingProps {
  selectedConverter: number; // Assuming this is the index (0, 1, 2, etc.)
  setValue:any,
  isDisabled:Boolean
  
}

const UnitListing = ({ selectedConverter,setValue,isDisabled }: UnitListingProps) => {
  // 1. Get the category string and cast it as a valid key for the units object
  const selected = conversions[selectedConverter] as keyof typeof units;
  const [selectedUnit,setSelectedUnit] = useState(NaN)
  
  useEffect(()=>{
    setSelectedUnit(NaN);
    setValue('')
  },[selectedConverter,isDisabled])

  return (
    <>
      <ul className={`${isDisabled && "opacity-50 pointer-events-none select-none"}flex flex-col gap-1 w-[60%] p-1 text-center outline dark:outline-gray-600 dark:bg-gray-700 outline-gray-400 bg-gray-300 rounded-lg`}>
          {units[selected].map((u:string,i:number)=>(
              <li key={i} onClick={()=>{setSelectedUnit(i);setValue(units[selected][i])}}   className={`rounded-lg font-medium hover:text-white cursor-pointer select-none ${selectedUnit === i ? 'bg-violet-600 hover:bg-violet-600 text-white':'hover:bg-violet-500'}`}>{u}</li>
          ))}
      </ul>
    </>
  )
}

export default UnitListing;