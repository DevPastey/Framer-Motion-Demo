import { motion } from "motion/react";

const ComplexAnimation = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <motion.div 
      
      animate={{
        translateX: 300,
        translateY: -300,
        scale: [0.3, 1.2],
        rotate: 360,

      }}

      transition={{
        duration: 2,
        ease: "linear"

      }}
       className="bg-pink-500 h-[200px] w-[200px]"></motion.div>
    </div>
  )
}

export default ComplexAnimation