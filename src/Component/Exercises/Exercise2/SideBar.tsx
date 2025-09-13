import { motion } from "motion/react";
import { useState } from "react";
import { FaUser } from "react-icons/fa";
import { FiSettings } from "react-icons/fi";
import { IoHome, IoMenu } from "react-icons/io5";

const SideBar = () => {

  const [showSidebar, setShowSidebar] = useState<boolean>(false);

  const handleSideBar = () => {
    setShowSidebar(!showSidebar);
  }
  return ( 
    <>
      <motion.div className="bg-slate-900 flex flex-col absolute top-0 bottom-0 w-50 text-white justify-between items-center py-14"
        initial={{ x: -200 }}
        animate={{
          translateX: showSidebar ? 200 : -200 ,
        }}

        transition={{
          duration: 0.8,
          ease: "easeInOut"
        }}
      >
        <div className="flex flex-col ">
          <IoHome size={24}/>
        </div>
        
        <div className="flex flex-col gap-6">
          <FaUser size={24} />
          <FiSettings size={24} />
        </div>
        
      </motion.div>

      <div className="absolute flex justify-center items-center top-0 left-35 text-black pl-21 pt-2">
        <IoMenu size={30} onClick={handleSideBar}  /> 
        <h2>Menu</h2>
      </div>
    </>
  )
}

export default SideBar