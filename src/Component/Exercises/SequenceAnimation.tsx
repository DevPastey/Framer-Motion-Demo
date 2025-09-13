import { motion } from "motion/react";
const SequenceAnimation = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      {[...Array(5)].map((_, index) => (
        <motion.div key={index}
          className="bg-blue-400 h-[50px] w-[50px] mb-3"

          animate={{
            rotate: 360,
            translateX: [0, 200],
          }}

          transition={{
            duration: 1,
            ease: "easeInOut",
            delay: index * 0.3,
          }}
         ></motion.div>
      ))}
    </div>
  )
}

export default SequenceAnimation