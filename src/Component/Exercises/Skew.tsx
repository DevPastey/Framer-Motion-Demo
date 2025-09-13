import { motion } from "motion/react"
import { useState } from "react"
const Skew = () => {
  const [isSkewed, setIsSkewed] = useState(true)
  return (
    <div className="flex justify-center items-center h-screen">
      <motion.div
        animate={{
          skewX: isSkewed ? 20 : 0
        }}

        transition={{
          duration: 0.5,
          ease: "linear"
        }}

        onClick={() => setIsSkewed(!isSkewed)}
       className="bg-purple-700 h-60 w-60"></motion.div>
    </div>
  )
}

export default Skew