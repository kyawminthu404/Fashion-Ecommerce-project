import React from 'react'

const Title = ({ text1, text2 }) => {
  return (
    <div className='inline-flex items-center gap-2 font-semibold'>
      <p>{text1} <span className='text-gray-700'>{text2}</span></p>
      <p className='w-[3rem] md:w-[5rem] mt-1 h-[1px] md:h-[2px] border md:border-2 border-gray-700'></p>
    </div>
  )
}

export default Title