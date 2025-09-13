import { easeInOut, motion } from "motion/react";
import HeartButton from "./HeartButton";
const HeartAnimation = () => {
  return (
    <div className="flex flex-col gap-40 justify-center items-center h-screen">

      

      <div className="-ml-28">
        

        <motion.div 
        className=" relative ">
          
          <div className=" absolute bg-pink-500 h-[100px] w-[100px] rotate-45"></div>
          <span className="absolute bg-pink-500 h-[100px] w-[100px] rounded-full -top-[37px] -right-[62px]" ></span>
          <span className="absolute bg-pink-500 h-[100px] w-[100px] rounded-full -bottom-[64px] left-[36px]"></span>

          <motion.div initial={{ opacity: 1 }}
            animate={{ opacity: [1, 0, 1]}}
            transition={{ duration: 0.4,
              delay: 0.4,
              repeat: Infinity,
              ease: easeInOut
            }}
            className="absolute bottom-[90px] right-[60px]">
            <div className=" relative">
              <div className=" absolute bg-pink-500 h-[10px] w-[10px] rotate-45"></div>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -top-[3px] -right-[6px]" ></span>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -bottom-[7px] left-[4px]"></span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 1 }}
            animate={{ opacity: [1, 0, 1, 0, 1, 0, 1, 0, 1] ,
              translateY: [0, -80,],
            }}
            transition={{ duration: 3,
              delay: 0.3,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
            }}
            className="absolute -bottom-[70px] -right-[150px]">
            <div className=" relative">
              <div className=" absolute bg-pink-500 h-[10px] w-[10px] rotate-45"></div>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -top-[3px] -right-[6px]" ></span>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -bottom-[7px] left-[4px]"></span>
            </div>
          </motion.div>
          <motion.div animate={{
            scale: [0.7, 1.3],
            opacity: [1, 0],
            translateY: [0, -60],
          }}
          transition={{
            duration: 0.3,
            delay: 0.5,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          }}
            className="absolute -bottom-[70px] -right-[150px]">
            <div className=" relative">
              <div className=" absolute bg-pink-500 h-[10px] w-[10px] rotate-45"></div>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -top-[3px] -right-[6px]" ></span>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -bottom-[7px] left-[4px]"></span>
            </div>
          </motion.div>





          <motion.div  initial={{ opacity: 1 }}
            animate={{ opacity: [1, 0, 1]}}
            transition={{ duration: 0.4,
              delay: 0.4,
              repeat: Infinity,
              ease: easeInOut
            }}
            className="absolute bottom-[80px] -right-[90px]">
            <div className=" relative">
              <div className=" absolute bg-pink-500 h-[10px] w-[10px] rotate-45"></div>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -top-[3px] -right-[6px]" ></span>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -bottom-[7px] left-[4px]"></span>
            </div>
          </motion.div>

          <motion.div  initial={{ opacity: 1 }}
            animate={{ opacity: [1, 0, 1, 0, 1, 0, 1, 0, 1] ,
              translateY: [0, -80,],
            }}
            transition={{ duration: 3,
              delay: 0.5,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
            }}
            className="absolute bottom-[100px] -right-[120px]">
            <div className=" relative">
              <div className=" absolute bg-pink-500 h-[10px] w-[10px] rotate-45"></div>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -top-[3px] -right-[6px]" ></span>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -bottom-[7px] left-[4px]"></span>
            </div>
          </motion.div>
          <motion.div  animate={{
            scale: [0.7, 1.3],
            opacity: [1, 0],
            translateY: [0, -80],
          }}
          transition={{
            duration: 0.3,
            delay: 0.7,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          }}
            className="absolute bottom-[100px] -right-[120px]">
            <div className=" relative">
              <div className=" absolute bg-pink-500 h-[10px] w-[10px] rotate-45"></div>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -top-[3px] -right-[6px]" ></span>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -bottom-[7px] left-[4px]"></span>
            </div>
          </motion.div>




          <motion.div initial={{ opacity: 1 }}
            animate={{ opacity: [1, 0, 1, 0, 1, 0, 1, 0, 1] ,
              translateY: [0, -100,],
            }}
            transition={{ duration: 3,
              delay: 0.6,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
            }}
          className="absolute bottom-[70px] right-[20px]">
            <div className=" relative">
              <div className=" absolute bg-pink-500 h-[10px] w-[10px] rotate-45"></div>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -top-[3px] -right-[6px]" ></span>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -bottom-[7px] left-[4px]"></span>
            </div>
          </motion.div>
          <motion.div animate={{
            scale: [0.7, 1.3],
            opacity: [1, 0],
            translateY: [0, -100],
          }}
          transition={{
            duration: 0.3,
            delay: 0.8,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          }}
          className="absolute bottom-[70px] right-[20px]">
            <div className=" relative">
              <div className=" absolute bg-pink-500 h-[10px] w-[10px] rotate-45"></div>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -top-[3px] -right-[6px]" ></span>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -bottom-[7px] left-[4px]"></span>
            </div>
          </motion.div>




          <motion.div initial={{ opacity: 1 }}
            animate={{ opacity: [1, 0, 1, 0, 1, 0, 1, 0, 1] ,
              translateY: [0, -100,],
            }}
            transition={{ duration: 3,
              delay: 0.7,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
            }}
            className="absolute -bottom-[30px] right-[80px]">
            <div className=" relative">
              <div className=" absolute bg-pink-500 h-[10px] w-[10px] rotate-45"></div>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -top-[3px] -right-[6px]" ></span>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -bottom-[7px] left-[4px]"></span>
            </div>
          </motion.div>
          <motion.div animate={{
            scale: [0.7, 1.3],
            opacity: [1, 0],
            translateY: [0, -100],
          }}
          transition={{
            duration: 0.7,
            delay: 0.9,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          }}
            className="absolute -bottom-[30px] right-[80px]">
            <div className=" relative">
              <div className=" absolute bg-pink-500 h-[10px] w-[10px] rotate-45"></div>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -top-[3px] -right-[6px]" ></span>
              <span className="absolute bg-pink-500 h-[10px] w-[10px] rounded-full -bottom-[7px] left-[4px]"></span>
            </div>
          </motion.div>

        </motion.div>
      </div>

      <HeartButton />     
      
      
    </div>
  )
}

export default HeartAnimation