import { motion } from "motion/react";

const App = () => {
  return (
    <div  className="flex flex-col justify-center items-center h-screen -gap-5">
      <div className="flex justify-center items-center">
        <motion.div className="bg-blue-600 w-20 h-20 rounded-full" 
          initial={{ x: 0, scale: 0.2 }}
          animate={{ x: -72, y: -5,scale: 0.7 }}
          transition={{ delay: 0.35, duration: 0.5, ease: 'easeOut', }} 
        />

        <motion.div className="bg-pink-600 w-20 h-20 rounded-full" 
          initial={{ x: 0, }}
          animate={{ y: -70, scale: 0.4 }}
          transition={{ delay: 0.5, duration: 0.5, ease: 'easeOut' }} 
        />

        <motion.div className="bg-blue-600 w-20 h-20 rounded-full" 
          initial={{ x: 0 , }}
          animate={{ x: 72, y: -5, scale: 0.8 }}
          transition={{ delay: 1.5, duration: 0.5, ease: 'easeOut' }} 
        />
      </div>

      <div className="flex justify-center items-center">

        <motion.div className="bg-green-600 w-20 h-20 rounded-full" 
          initial={{ x: 0 }}
          animate={{  x: -70,scale: 0.2 }}
          transition={{ delay: 0.8, duration: 0.5, ease: 'easeOut' }} 
        />

        <motion.div className="box" 
          initial={{ x: 0, scale: 0.3 }}
          animate={{ x: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 2, ease: 'easeOut' }} 
        />

        <motion.div className="bg-green-600 w-20 h-20 rounded-full" 
          initial={{ x: 0, scale: 0.51}}
          animate={{ x: 70, scale: 0.3}}
          transition={{ delay: 1.1, duration: 0.5, ease: 'easeOut' }} 
        />
      </div>
      
      

      


      <div className="flex justify-center items-center">
        <motion.div className="bg-pink-600 w-20 h-20 rounded-full" 
          initial={{ x: 0,  scale: 0.3 }}
          animate={{ x: -72, y: 20, scale: 0.7 }}
          transition={{ delay: 1.3, duration: 0.5, ease: 'easeOut' }} 
        />

        <motion.div className="bg-blue-600 w-20 h-20 rounded-full" 
          initial={{ x: 0 }}
          animate={{ y: 70, scale: 0.7 }}
          transition={{ delay: 1.8, duration: 0.5, ease: 'easeOut' }} 
        />

        <motion.div className="bg-pink-600 w-20 h-20 rounded-full" 
          initial={{ x: 0, scale: 0.5 }}
          animate={{ x: 72, y: 20, scale: 0.9 }}
          transition={{ delay: 0.6, duration: 0.5, ease: 'easeOut' }} 
        />
      </div>

    </div>


  )
}

export default App