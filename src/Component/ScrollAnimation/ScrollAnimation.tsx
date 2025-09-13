import { useScroll, useTransform, motion } from "motion/react"


const ScrollAnimation = () => {
  const {scrollY} = useScroll();
  const scale = useTransform(scrollY, [0, 1000], [1, 0.5])
  //const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const borderRadius = useTransform(scrollY, [0, 300], ["0%", "50%"]);



  return (
    <div className="relative h-screen overflow-hidden">
      <motion.img src="https://images.unsplash.com/photo-1728408828574-70a460530093?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Background"
      style={{ scale, borderRadius }}
      className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="sticky flex top-0 items-center justify-center h-screen">
        <h1 className="text-white text-4xl">Scroll To Animate</h1>
      </div>
    </div>
  )
}

export default ScrollAnimation