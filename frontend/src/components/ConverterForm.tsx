import { useEffect, useState, type ChangeEvent } from "react";
import { conversions,unitShortForms } from "../data/data";
import UnitListing from "./UnitListing";
import {convert_unit} from '../services/index';
import type {Payload} from '../services/index';

const ConverterForm = ({selectedConverter}:any) => {
  const [fromUnit,setFromUnit] = useState('');
  const [toUnit,setToUnit] = useState('');
  const [inputValue,setInputValue] = useState('');
  const [result,setResult] = useState<string|number>('');
  // const [error,setError] = useState('');
  const [isDisabled,setIsDisabled] = useState<Boolean>(true)
  const [currentConverter,setCurrentConverter] = useState<number>(selectedConverter)
  const [isLoading,setIsLoading] = useState<boolean>(false)
  const validateInput = (e:ChangeEvent<HTMLInputElement>) =>{
    const value = e.target.value;
      if (value === "" || /^-?\d*\.?\d*$/.test(value)) {
      setInputValue(value);
    }
  }
  
  const convert = async (payload:Payload) =>{
    const res = await convert_unit(payload)
    
    if(res.status === "error"){
      // setError(res.message);
      console.log(res.message)
    }else{
      setResult(res.result);
      // setError('')
      setIsLoading(false)
    }

  }

  useEffect(()=>{
    if(fromUnit.trim() != "" && inputValue.trim() !== ""){
      setIsDisabled(false)
    }else{
      setIsDisabled(true)
      setResult('');
    }
    
    const ready_to_fetch = (selectedConverter>=0 && fromUnit && inputValue && toUnit && !isDisabled && (currentConverter === selectedConverter));
    setCurrentConverter(selectedConverter);

    if(ready_to_fetch){
      const payload={
          category:conversions[selectedConverter],
          fromUnit:fromUnit,
          toUnit:toUnit,
          value:inputValue
        }
        setIsLoading(true);
        convert(payload)
    }    

  },[selectedConverter,fromUnit,inputValue,toUnit])
  return (
    <>
        <div id="convertForm" className='w-[60%] h-[70%] border dark:border-gray-800 dark:bg-gray-900 bg-gray-100 border-gray-200  rounded-xl p-1'>
          <div className="container flex gap-1 justify-center p-1">
            <div className="from-container w-[50%] h-50 ps-5 flex flex-col gap-2">
                <p className="font-medium">From:</p>
                <div className="flex">
                  <input type="text" value={inputValue} onChange={validateInput}  className="p-5 h-10 outline dark:outline-gray-600 dark:bg-gray-700 outline-gray-400 bg-gray-300 rounded-l-lg" placeholder="Enter Value" readOnly={false} />
                  <span className="inline-flex items-center px-4 h-10 dark:outline-gray-600 dark:bg-gray-700 outline-gray-400 outline outline-l-gray-700 bg-gray-300 rounded-r-lg">
                    {(fromUnit ? (unitShortForms[fromUnit]?unitShortForms[fromUnit]:"unit") : "unit")}
                  </span>
                </div>
                <div className="unit-listing">
                <UnitListing selectedConverter={selectedConverter} setValue={setFromUnit} isDisabled={false}/>
                </div>
            </div>               
            <div className="to-container w-[50%] h-50 ps-5 flex flex-col gap-2">
              <p className="font-medium">To:</p>
              <div className="flex">
                <input
                  type="text"
                  value={isLoading ? "Converting..." : result}
                  className={`p-5 h-10 outline dark:outline-gray-600 dark:bg-gray-700 outline-gray-400 bg-gray-300 rounded-l-lg pointer-events-none transition-opacity ${
                    isLoading ? "animate-pulse text-gray-500 dark:text-gray-400 italic" : ""
                  }`}
                  tabIndex={-1}
                  placeholder="Result"
                  readOnly={true}
                />
                <span className="inline-flex items-center px-4 h-10 dark:outline-gray-600 dark:bg-gray-700 outline-gray-400 outline outline-l-gray-700 bg-gray-300 rounded-r-lg">
                  {(toUnit ? (unitShortForms[toUnit]?unitShortForms[toUnit]:"unit") : "unit")}
                </span>
              </div>
              <div className="unit-listing">
                <UnitListing selectedConverter={selectedConverter} setValue={setToUnit} isDisabled={isDisabled}/>
              </div>
            </div>              
          </div>
        </div>
    </>
  )
}

export default ConverterForm