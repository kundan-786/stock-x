import React from 'react'
import { MdMenu } from "react-icons/md";
import { FaGlobe } from "react-icons/fa";
const Header = () => {
  return (
    <header className='bg-black text-white '>
        <div className="flex p-2 justify-between">
             <div className="flex gap-4">
                <div><MdMenu size={24} /></div>
             <div>Webapp</div>
        </div>
         <div className="flex gap-4">
               <FaGlobe size={24} />
                <div>Profile</div>
        </div>
        </div>
       
     
    </header>
  )
}

export default Header