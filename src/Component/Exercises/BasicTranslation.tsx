import { easeInOut, motion } from "motion/react";
import { useState } from "react";


const BasicTranslation = () => {

  const [isSlide, setIsSlide] = useState(false);



  
  const handleSlide = () => {

    setIsSlide(!isSlide);
    

  } 

  


  return (
    <div className="flex items-center justify-start h-screen p-50">
      <motion.div 

      
      initial={{x: 0}}
      animate={{ x: isSlide ? 400 : 0}}

      transition={{ duration: 3, ease: easeInOut }}


      onClick={handleSlide}
      
      className="size-[200px] bg-pink-500"></motion.div>
    </div>
  )
}

export default BasicTranslation