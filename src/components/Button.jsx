import React from 'react'

const Button = ({title,id,leftIcon,rightIcon,containerClass,onClick}) => {
  return (
    <button id={id} onClick={onClick} className={`group relative z-10 w-fit 
                                cursor-pointer overflow-hidden  
                                rounded-full bg-violet-50 px-5 py-3
                                text-black ${containerClass} transition-all  duration-200 ease-in-out
                                  hover:bg-yellow-300`}>
      {leftIcon}
      <span className="relative inline-flex overflow-hidden font-general text-xs uppercase">
        <div>
          {title}
        </div>
      </span>
      {rightIcon}
    </button>
  )
}

export default Button
