import { motion } from "motion/react"
const BouncingLoader = () => {
  return (
    <div className="flex items-center justify-center h-screen space-x-2">

      {[...Array(3)].map((_, index) => (
        <motion.div 
        key={index}
        className="w-4 h-4 bg-blue-500 rounded-full"
        animate={{ y: [0, -15, 0] }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          delay: index * 0.2,
          ease: "easeInOut"
        }}
        />
      ))}

    </div>
  )
}

export default BouncingLoader