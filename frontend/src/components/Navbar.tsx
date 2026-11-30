import  { useEffect, useState } from 'react';
import { MdLightMode  } from "react-icons/md";
// interface NavbarProps {
//     isDark:Boolean
// }
const Navbar = () => {
    const [theme,setTheme]=useState(()=>{
        const savedTheme:string|null = localStorage.getItem("theme");
        if(savedTheme){
            return savedTheme;
        }
        const systemTheme:boolean = window.matchMedia('(prefers-color-scheme: dark)').matches;
        return systemTheme ? 'dark':'light';
    })
    const init=()=>{
        localStorage.setItem("theme",theme);
        const root = document.documentElement;
        
        if(theme == 'dark'){ 
            root.classList.add('dark')
        }else{
            root.classList.remove('dark')
        }
    }

    useEffect(()=>{
        init()
    },[theme])
    const toggleTheme=()=>{
        return setTheme(theme =='dark'?'light':'dark')
    }
  return (
    <>
        <div id="navbar" className='h-10 text-white bg-violet-600  flex  justify-center'>
            <div className='w-[50%] flex justify-between items-center'>
                <i id="logo" className='text-2xl font-bold select-none'>unit converter</i>
                <div id="theme" className={`rounded-2xl  p-1 hover:bg-violet-400 text-${theme=='dark'?"black":"white"}`} title={`click to ${theme==='dark'?'light':'dark'} mode`}>
                    <MdLightMode onClick={toggleTheme}/>
                </div>
            </div>
        </div>
    </>
  )
}

export default Navbar;