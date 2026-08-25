import React, { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger);

const AnimatedTitle = ({title,containerClass}) => {
    const containerRef=useRef(null);
    useEffect(()=>{
        const ctx=gsap.context(()=>{ //It creates a context scope for your animations.
            const titleAnimation=gsap.timeline({
                scrollTrigger:{
                    trigger:containerRef.current,
                    start:'100 bottom',
                    end:'center bottom',
                    toggleActions:'play none none reverse', //onenter:play onleave:none onenterback:none onenterbackleave:play animation
                }
            });
            titleAnimation.to('.animated-word',{
                opacity:1,
                transform:'translate3d(0,0,0) rotateY(0deg) rotateX(0deg)',
                ease:'power2.inOut',
                stagger:0.02 //0.02 sec of delay between animate each word
            });
        },containerRef);
        return ()=>{ctx.revert()};//clean the animation on unmounted
    },[])
  return (
        <div ref={containerRef} 
        //A ref is like a pointer that React gives you to directly access a DOM node or a React element.
        //create it with const useRefVal = useRef(null);.
        //When you pass it into ref={useRefVal}, React will store the actual DOM element inside useRefVal.current.
            className={`animated-title ${containerClass}`}>
                {title.split('<br />').map((line,index)=>(
                    <div key={index} className='flex-center max-w-full flex-wrap gap-2 px-10 md:gap-3'>
                        {line.split(' ').map((word,i)=>(
                            <span key={i} className='animated-word' dangerouslySetInnerHTML={{__html:word}}/>
                        ))}
                    </div>
                ))}
        </div>
  )
}

export default AnimatedTitle
