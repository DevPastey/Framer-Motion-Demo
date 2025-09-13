import {motion} from 'motion/react'
import { useState } from 'react';

const Variant = () => {
  const [isVisible, setIsVisible] = useState(false);

  const boxVariants = {
    hidden: { opacity: 0, scale: 0.7 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.5 },
    hover: { scale: 1.7, rotate: 10, backgroundColor: '#f59e0b', marginBottom: 40,
     },
  }



  return (
    <div className='flex items-center justify-center h-screen gap-4 flex-col'>
      <motion.div 
      className='w-30 h-30 bg-yellow-300 rounded-full'
      variants={boxVariants}
      initial='hidden'
      animate={isVisible ? 'visible' : 'hidden'}
      transition={{ duration: 2, ease: 'easeInOut', delay: 0.5 }}
      exit='exit'
      whileHover='hover'
      />

      <button className='px-4 py-2 bg-blue-500 text-white rounded-md'
      onClick={() => setIsVisible(!isVisible)}
      >
        {isVisible ? 'Hide' : 'Show'}
      </button>
    </div>
  )
}

export default Variant