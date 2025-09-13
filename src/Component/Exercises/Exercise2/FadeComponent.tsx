import { motion } from "motion/react";
import { useState } from "react";


const FadeComponent = () => {

  const [isFade, setIsfade] = useState<boolean>(false);

  return (
    <div className=" flex flex-col justify-center items-center">
      <motion.div className="max-w-sm mx-auto bg-white shadow-lg rounded-lg overflow-hidden cursor-pointer"
        
        animate={{
          opacity: isFade ? 0 : 1,
        }}

        transition={{ duration:1, ease: 'linear',} }
       
        >
          <img
            className="w-full h-48 object-cover" 
          src="https://images.unsplash.com/photo-1728408828574-70a460530093?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Card Image" />

          <div className="p-6">
            <h2 className="text-xl font-semibold mb-2">Card Title</h2>
            <p className="text-gray-700 mb-4">This is a simple Card with Framer motion animation and tailwind CSS for styling.</p>
            
          </div>


        </motion.div>
        <button  className="px-4 py-2 mt-6 bg-teal-500 text-white rounded hover:bg-teal-300 transition"
          onClick={() => setIsfade(!isFade)}
        >{isFade ? 'Fade In' : 'Fade Out'}</button>
        
    </div>
  )
}

export default FadeComponent