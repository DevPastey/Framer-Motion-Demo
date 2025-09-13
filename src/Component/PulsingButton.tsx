import { motion } from "motion/react"


const PulsingButton = () => {
  return (

    <div className="flex items-center justify-center h-screen"> 
      <motion.button className="bg-blue-500 text-white font-bold py-2 px-4 rounded outline:none 
      shadow-lg hover:bg-blue-600 focus:outline-none"
      animate={{
        scale: [1, 1.3, 1],
        backgroundColor: ["#3b82f6", "#60a5fa", "#3b82f6"],
       }}
       transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
      >
        Click Me
      </motion.button >
    </div>
    
      

  )
}

export default PulsingButton
