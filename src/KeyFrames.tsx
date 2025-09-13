import { motion } from "motion/react"


const KeyFrames = () => {
  return (
    <div className="flex justify-center items-center h-screen -gap-5">

      <motion.div className="box"
      animate={{ 
        rotate: [0, 0, 270, 270, 0],
        borderRadius: ['20%', '20%', '50%', '50%', '20%'],

       }}
      transition={{ duration: 2, ease: 'linear', repeat: Infinity }}
      />

    </div>
  )
}

export default KeyFrames