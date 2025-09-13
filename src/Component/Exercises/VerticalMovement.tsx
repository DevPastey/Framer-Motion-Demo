import { motion, useSpring } from "motion/react"

const VerticalMovement = () => {
  const bounce = useSpring(0);
  bounce.set(108)
  return (
    <div className="flex justify-center items-center h-screen">
      <motion.div 
      animate={{
        y: [0, -100,  0]
      }}
      style={{
        y: bounce
      }}

      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'linear',
      }}
       className="box"></motion.div>
    </div>
  )
}

export default VerticalMovement