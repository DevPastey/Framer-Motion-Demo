import { motion } from "motion/react"
import { useState } from "react";

const FlippingCard = () => {
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const cardVariants = {
    front: { rotateY: 0 },
    back: { rotateY: 180 }
  };

  return (
    <motion.div onClick={() => {setIsFlipped(!isFlipped)}} className="perspective-1000 flex items-center justify-center h-screen bg-black">
      <div className="w-64 h-40 bg-white-rounded-lg shadow-lg overflow-hidden transform-style-preserve-3d relative">

        <motion.div 
         className={`absolute inset-0 bg-green-500 flex justiy items-center justify-center text-xl font-bold ${isFlipped ? '' : ''}`}
         variants={ cardVariants}
         initial="front"
          animate={isFlipped ? "back" : "front"}
          transition={{ duration: 0.6,}}
         >
          {/*isFlipped ? 'Front Side' : 'Back Side'*/}
          Front Side
        </motion.div>

        <motion.div className="absolute inset-0 bg-pink-500 flex justiy items-center justify-center text-xl font-bold"
          variants={cardVariants}
          initial="back"
          animate={isFlipped ? "front" : "back"}
          transition={{ duration: 0.6,}}>
          Back Side
        </motion.div>

        


      </div>
    </motion.div>
  )
}

export default FlippingCard