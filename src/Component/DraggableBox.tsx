import { useMotionValue, useTransform, motion } from 'motion/react'


const DraggableBox = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

 const backgroundColor = useTransform(x, [-100, 100], ['#ff0000', '#00ff00'])

  return (
      <div className="flex justify-center items-center h-screen">
        <motion.div drag dragConstraints={{
          left: -200,
          right: 200,
          top: -200,
          bottom: 200,
        }}

        style={{ x, y, backgroundColor }}
        className='w-32 h-32 flex justify-center items-center rounded-lg shadow-lg cursor-grab'
        >
          <span className="text-white">Drag Me</span>
        </motion.div>
          </div>
    
  )
}

export default DraggableBox