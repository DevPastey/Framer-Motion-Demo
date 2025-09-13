import { motion } from "motion/react"
const Gestures = () => {
  return (

    <div className="flex flex-col items-center justify-center h-screen gap-4">
      {/* while hovering */}
      <motion.div
        className="w-32 h-32 bg-blue-500"
        whileHover={{ scale: 1.2, rotate: 10 }}
        transition={{type: 'spring', stiffness: 300}} 
      />

      {/* while tapping */}
      <motion.div
        className="w-32 h-32 bg-pink-500"
        whileTap={{ scale: 0.4, rotate: 60, backgroundColor: 'purple' }}
        transition={{type: 'spring', stiffness: 300}} 
      />

      {/* while dragging */}
      <motion.div
        className="w-32 h-32 bg-yellow-500"
        drag
        dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
      />

    </div>
      
  )
}

export default Gestures