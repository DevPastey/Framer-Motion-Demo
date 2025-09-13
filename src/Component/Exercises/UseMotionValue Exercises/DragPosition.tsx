import { animate } from "motion";
import { motion, useMotionValue } from "motion/react";
import { useRef } from "react";

const DragPosition = () => {

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const positionRef = useRef<HTMLSpanElement>(null);

  const scale = useMotionValue(1);

  const handlePositionRef = () => {
    if (positionRef.current) {
      positionRef.current.textContent = `Position: ( ${x.get().toFixed(2)}, ${y.get().toFixed(2)} )`;
    }
  }

  

  const handleClick = () => {
    const viewportHeight = Math.floor(window.innerHeight);
    const viewportWidth = Math.floor(window.innerWidth);

    const boxHeight = 120;
    const boxWidth = 120;


    const maxX = (viewportWidth - boxWidth) / 2;
    const maxY = (viewportHeight - boxHeight) / 2;


    const xValue = Math.floor(Math.random() * (maxX * 2) )- (maxX + 1);
    const yValue = Math.floor(Math.random() * (maxY * 2) ) - (maxY + 1);

    animate(x, xValue, { duration: 0.5, ease: "easeInOut" });
    animate(y, yValue, { duration: 0.5, ease: "easeInOut" });
  }
  
  return (
    <div className="flex justify-center items-center flex-col gap-5 cursor-grab">
      {/* <motion.div className="bg-blue-500 h-40 w-40 flex justify-center items-center font-bold" 
        onDrag={handlePositionRef}
        drag
        dragConstraints={{
          top: -300,
          left:-300,
          right: 300,
          bottom: 300
        }}
        style={{ x, y}}
        
      > Drag me!</motion.div>
      <span ref={positionRef} className="">
       Position: ( {x.get()}, {y.get()} )
      </span> */}

      <motion.button
        className="bg-pink-700 px-4 py-2 mt-6 rounded hover:bg-pink-600 transition"
        onHoverStart={() => scale.set(1.3)}
        onHoverEnd={() => scale.set(1)}
        style={{ scale }}

        
      > 
        Hover Me! 
      </motion.button>

      <motion.div className="flex w-30 h-30 bg-teal-500 items-center justify-center hover:cursor-pointer"
        style={{ x, y }}
        onClick={handleClick}
        
      >
        Click Me
      </motion.div>
    </div>
  )
}

export default DragPosition