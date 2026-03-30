import { motion } from "motion/react"

const TextSection = () => {
  return (
    <div className="w-full px-[2vw] sm:px-[3.2vw] mt-8 mb-16 lg:my-20 pt-4 pb-12">
      <div className="flex flex-col gap-0 font-[200] uppercase text-[4.5rem] lg:text-[8rem] mt-8 md:mt-0">
        <motion.div
          className="leading-[3.5rem] lg:leading-[3rem] tracking-[-5px] lg:tracking-[-8px]"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          Life
        </motion.div>

        <motion.div
          className="leading-[4.5rem] lg:leading-[14rem] tracking-[-5px] lg:tracking-[-8px]"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          isn't perfect
        </motion.div>

        <motion.div
          className="leading-[3.5rem] lg:leading-[4rem] tracking-[-5px] lg:tracking-[-8px]"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          but your <span className="text-white bg-black border border-black rounded-md px-2 leading-[1.5em] lg:leading-[0px]">sneakers</span>
        </motion.div>

        <motion.div
          className="leading-[3rem] lg:leading-[12rem] tracking-[-5px] lg:tracking-[-8px]"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          can be.
        </motion.div>
      </div>
    </div>
  )
}

export default TextSection