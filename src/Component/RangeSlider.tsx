import { useRef, useState } from "react";
import { motion, useSpring } from "motion/react";



const RangeSlider = () => {
  
  const [value, setValue] = useState<number>(2.5);

  const [boxPosition, setBoxPosition] = useState<number>(240)
  const [tiltLeft, setTiltLeft] = useState(false);
  


  const slideInputHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseFloat(e.target.value);
    const minValue = 0;
    const maxValue = 5;
    const trackWidth = 500
    const percentage = (newValue - minValue) / (maxValue - minValue);
    const thumbwidth = 24
    const offSet = percentage * (trackWidth - thumbwidth);

    setBoxPosition(offSet);
    setValue(newValue);
    scale.set(newValue);

    setTiltLeft(!tiltLeft);
  }



  const scale = useSpring(1);
  const rotation = useSpring(0);
  
  const angle = tiltLeft ? -6 : 6
  rotation.set(angle);

  const timeoutRef = useRef<ReturnType <typeof setTimeout>|null>(null);
  if (timeoutRef.current ) {
    clearTimeout(timeoutRef.current);
  }

  timeoutRef.current = setTimeout(() => {
    rotation.set(0)
  }, 200);

  return (
    <div className="flex flex-col justify-center items-center h-screen">

      <motion.div className="box mb-25" style={{ scale }}/>

      <div className="relative w-[500px]">
        <input type="range" min={0} max={5} step={0.1} defaultValue={2.5} onInput={slideInputHandler}
        className=" relative
          appearance-none
          w-[500px] h-[20px] bg-gray-300 rounded-full


          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:h-[24px]
          [&::-webkit-slider-thumb]:w-[24px]
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-blue-500
          [&::-webkit-slider-thumb]:cursor-pointer
          [&::-webkit-slider-thumb]:mt-[0px]

          [&::-moz-range-thumb]:h-[24px]
          [&::-moz-range-thumb]:w-[24px]
          [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:bg-blue-500
          [&::-moz-range-thumb]:cursor-pointer "
        />

        <motion.div className="absolute"
          initial={{
            rotateZ: 0
          }}

          animate={{ 
            left: boxPosition,
          }}

          style={{ rotateZ: rotation}}

          exit={{rotateZ: 0}}


          transition={{ type: 'spring', stiffness: 400 }}>
          <span className="
          bg-gradient-to-br from-purple-800 to-blue-400 h-8 z-2
          w-8 absolute bottom-[38px] -left-[5px] justify-center items-center flex text-white font-bold
          ">{value}</span>
          <span className="absolute bottom-[32px] left-[5px] h-3 w-3 rotate-45 bg-blue-400"></span>
        </motion.div>

        
        
      </div>
        
    </div>
  )
}

export default RangeSlider