import React from 'react'
import AnimatedTitle from './AnimatedTitle'
import { useRef } from 'react';
import gsap from 'gsap/all';
import RoundedCorners from './RoundedCorners';
import Button from './Button';
import {useNavigate } from 'react-router-dom';
import { TiLocationArrow } from 'react-icons/ti';

const Story = () => {
    const navigate=useNavigate();
    const frameRef=useRef(null);
    const handleMouseLeave=()=>{
        const element=frameRef.current;
        gsap.to(element,{
            duration:0.3,
            rotateX:0,rotateY:0,
            transformPerspective:500,
            ease:'power1.inOut',
        })
    }
    const handleMouseMove=(e)=>{
        const {clientX,clientY}=e;
        const element=frameRef.current;
        if(!element)return;

        const rect=element.getBoundingClientRect();//rectangular property of element
        const x=clientY-rect.left;
        const y=clientX-rect.top;

        const centerX=rect.width/2;
        const centerY=rect.height/2;
        const rotateX=((y-centerX)/centerY)*-10;
        const rotateY=((x-centerY)/centerX)*10;

        gsap.to(element,{
            duration:0.3,
            rotateX,rotateY,
            transformPerspective:500,
            ease:'power1.inOut',
        })
    }
  return (
    <section id='story' className='min-h-dvh w-screen bg-black text-blue-50'>
        <div className="flex size-full flex-col items-center py-10">
            <p className="font-general text-sm uppercase md:text-[10px]">the multiversal ip world</p>
            <div className="relative size-full">
                <AnimatedTitle 
                            title="The St<b>o</b>ry Of <br /> a Hidden Real<b>m</b>"
                            sectionId="#story"
                            containerClass="mt-5 pointer-event-none mix-blend-difference relative z-10"
                            />
                <div className="story-img-container ">
                    <div className="story-img-mask">
                        <div className="story-img-content ">
                            <img
                                src="/img/entrance.webp" 
                                alt="entrance"
                                ref={frameRef}
                                onMouseMove={handleMouseMove} 
                                onMouseLeave={handleMouseLeave}
                                onMouseEnter={handleMouseLeave}
                                onMouseUp={handleMouseLeave}
                                className='size-full object-cover object-center'
                            />
                        </div>
                    </div>
                    <RoundedCorners />
                </div>
            <div className="absolute inset-x-0 bottom-4 z-20 flex w-full justify-center px-4 md:bottom-10 md:justify-end md:pr-16 lg:pr-24">
                <div className="flex h-full w-fit flex-col items-center md:items-start">
                    <p className="mt-3 max-w-xs text-center font-circular-web text-violet-50 sm:max-w-sm md:max-w-md md:text-start">
                        Where realms converge, lies Zentry and the boundless pillar.
                        Discover its secrets and shape your fate amidst infinite
                        opportunities.
                    </p>
                    <Button
                        id="realm-btn"
                        title="discover prologue"
                        leftIcon={<TiLocationArrow className='self-start'/>}
                        containerClass="mt-5 flex gap-2"
                        onClick={()=>navigate('/prologue')}
                    />
                </div>
            </div>
            </div>
        </div>
    </section>
  )
}

export default Story

/**
| Prefix | Min Width | CSS Media Query | Typical Use |
| --- | --- | --- | --- |
| **sm** | 640px | ``@media ``(min-width: ``640px)`` | Small tablets, large phones |
| **md** | 768px | ``@media ``(min-width: ``768px)`` | Tablets, small laptops |
| **lg** | 1024px | ``@media ``(min-width: ``1024px)`` | Laptops, desktops |
| **xl** | 1280px | ``@media ``(min-width: ``1280px)`` | Large desktops |
| **2xl** | 1536px | ``@media ``(min-width: ``1536px)`` | Very large monitors |
 */