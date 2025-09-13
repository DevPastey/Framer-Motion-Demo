import { motion } from "motion/react";

const AnimatedCard = () => {
  return (
    <div>
      <div className="flex justify-center items-start mt-[30rem]">
        <div className="w-full flex flex-col gap-[5rem] justify-center items-center h-[200vh]">
          <motion.div 
            initial={{ scale: 0.5, opacity:0}}
            whileInView={{
              scale: 1.1,
              opacity: 1,
            }}
            transition={{ duration: 0.5 }}

            className="bg-white rounded-lg shadow-lg p-6 text-center">
            <h2 className="text-2xl font-bold mb-2 text-black"> Amazing Card </h2>
            <p className="text-gray-600">
              This card animates beautifly into view!
            </p>
          </motion.div>

          <motion.div 
            initial={{ scale: 0.5, opacity:0, translateX: -50}}

            whileInView={{
              scale: 1.1,
              opacity: 1,
              translateX: [-50, 30, 10, 0 ]
            }}
            transition={{ duration: 0.5 }}
            

            className="bg-white rounded-lg shadow-lg p-6 text-center">
            <h2 className="text-2xl font-bold mb-2 text-black"> Amazing Card </h2>
            <p className="text-gray-600">
              This card 2 animates beautifly into view!
            </p>
          </motion.div>
        </div>
      </div>

    </div>
  )
}

export default AnimatedCard