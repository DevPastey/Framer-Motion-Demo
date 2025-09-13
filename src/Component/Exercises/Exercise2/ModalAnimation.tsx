import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const ModalAnimation = () => {

  const [isOpen, setIsOpen] = useState(false);
  const [isExit, setIsExit] = useState(false);

  const maxHeight = 340;

  const handleOpenModal = () => {
    setIsOpen(true);
  }

  return (
    <div className="flex flex-col justify-center items-center"> 
      <button className="px-4 py-2 mt-6 bg-teal-500 text-white rounded hover:bg-teal-300 transition" 
        onClick={handleOpenModal}
      >Open Modal</button>


      <AnimatePresence initial={false}>
        {isOpen && (
          <div className="bg-slate-800 inset-0 fixed flex justify-center items-center gap-6">
          <motion.div key={1} className="w-90 h-85  px-3 pt-3 bg-white shadow-xl rounded-lg overflow-hidden cursor-pointer z-4"
            initial={{
              height: 0
            }}
            animate={{
              height: isOpen ? maxHeight : 0,
              
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: 1.2,
              ease: "easeInOut"
            }}
            >
            <h1 className="font-bold text-2xl mb-3">Modal box 1</h1>
            <p className="text-gray-500">This is modal box that contains a litte text. It is toggled by the button below and animated as a dropdown.
            </p>
            <p className="text-gray-500">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Itaque, atque perferendis harum magnam a rerum modi? Aperiam enim ipsam vero!</p>
            <button className="px-4 py-2 mt-6 bg-teal-500 text-white rounded hover:bg-teal-300 transition"
              onClick={() => setIsOpen(false)} 
            >Close</button>
          </motion.div>
        
          <motion.div key={2} className="w-90 h-85  px-3 pt-3 bg-white shadow-xl rounded-lg overflow-hidden cursor-pointer z-4"
            initial={{
              y: -800
            }}
            animate={{
              y: isOpen ? 0 : '',
            }}
            exit={{
              y: 800,
            }}
            transition={{
              duration: 1.2,
              ease: "easeInOut"
            }}
            >
            <h1 className="font-bold text-2xl mb-3">Modal box 2</h1>
            <p className="text-gray-500">This is modal box that contains a litte text. It is toggled by the button below and animated as a dropdown.
            </p>
            <p className="text-gray-500">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Itaque, atque perferendis harum magnam a rerum modi? Aperiam enim ipsam vero!</p>
            <button className="px-4 py-2 mt-6 bg-teal-500 text-white rounded hover:bg-teal-300 transition"
              onClick={() => setIsOpen(false)} 
            >Close</button>
          </motion.div>
        </div>
        )}
        
      </AnimatePresence>
    </div>
  )
}

export default ModalAnimation