import { motion, useSpring } from "motion/react";




const RotateAnimation = () => {
  const rotation = useSpring(0);
  rotation.set(360);

  return (
    <div>
      <div className="flex justify-center items-center h-screen">
        <motion.div className="max-w-sm mx-auto bg-white shadow-lg rounded-lg overflow-hidden cursor-pointer"
        initial={{ rotate: 0}}
        animate={{rotate: 360}}

        transition={{ repeat: Infinity, duration:1, ease: 'linear',} }
       
        >
          <img
            className="w-full h-48 object-cover" 
          src="https://images.unsplash.com/photo-1728408828574-70a460530093?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Card Image" />

          <div className="p-6">
            <h2 className="text-xl font-semibold mb-2">Card Title</h2>
            <p className="text-gray-700 mb-4">This is a simple Card with Framer motion animation and tailwind CSS for styling.</p>
            <button className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-300 transition">learn More</button>
          </div>


        </motion.div>

        
        
      </div>
    </div>
  )
}

export default RotateAnimation