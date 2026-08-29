import React from 'react'
import Button from './Button'
import { TiLocationArrow } from 'react-icons/ti'
const ImgClipBox=({src,clipClass})=>{
    return(
            <div className={clipClass}>
                <img src={src} alt="contact-imgs" />
            </div>
    )
}

const MailUs=(url)=>{
    window.open(url, "_blank", "noopener,noreferrer");
}

const Contact = () => {
  return (
    <div id='contact' className='my-20 min-h-96 w-screen px-10'>
      <div className="relative rounded-lg bg-black py-24 text-blue-50 sm:overflow-hidden">
        <div className="absolute -left-20 top-0 h-full w-72 hidden overflow-hidden sm:block lg:left-20 lg:w-96" >
            <ImgClipBox src="/img/contact-1.webp" clipClass="contact-clip-path-1"/>
            <ImgClipBox src="/img/contact-2.webp" clipClass="contact-clip-path-2 lg:translate-y-40 translate-y-60"/>
        </div>
        <div className="absolute -top-40 left-1/2 -translate-x-1/2  w-60 md:left-auto md:right-10 md:-translate-x-0 sm:top-1/2  lg:top-20 lg:w-80" >
            <ImgClipBox src="/img/swordman-partial.webp" clipClass="absolute md:scale-125  md:opacity-[0.9]"/>
            <ImgClipBox src="/img/swordman.webp" clipClass="sword-man-clip-path md:scale-125  md:opacity-[0.9]"/>
        </div>
        <div className='flex flex-col items-center text-center'>
            <p className='z-10 font-general text-[10px] uppercase mix-blend-exclusion'>
                Join SaroXZ
            </p>
            <p className='z-10 text-5xl special-font mt-10 font-zentry-regular leading-[0.9] md:text-[6rem] mix-blend-exclusion'>
                Let's b<b>u</b>ild the <br />new <b>e</b>ra of <br /> G<b>a</b>ming t<b>o</b>gether
            </p>
            <Button id="ContactUs" title="Contact Us" rightIcon={<TiLocationArrow className='self-end '/>} containerClass=" flex gap-2 mt-10 h-fit cursor-pointer" onClick={()=>MailUs('mailto:saravanan.r2857@gmail.com')} />
        </div>
      </div>
    </div>
  )
}

export default Contact

