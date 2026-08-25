import { useGSAP } from '@gsap/react';
import React from 'react';
import {ScrollTrigger} from 'gsap/all';
import { gsap } from "gsap/gsap-core";
import AnimatedTitle from './AnimatedTitle';
gsap.registerPlugin(ScrollTrigger);
const About = () => {
    useGSAP(()=>{
        const clipAnimation=gsap.timeline({
            scrollTrigger:{
                trigger:'#clip',
                start:'center center', //target viewport
                end:'+=800 center', // The animation continues for 800px of scrolling after the start point, ending when that distance is reached.
                scrub:0.5,//0.5s smoothing
                pin:true, //Keeps #clip fixed in place
                pinSpacing:true,//Adds spacing after the pinned element 
            }
        })
        clipAnimation.to(".mask-clip-path",{
            width:'100vw',
            height:'100vh',
            borderRadius:0,
        })
    })
  return (
    <div id="about" className='min-h-screen w-screen '>
        <div className='relative mb-8 mt-36 flex flex-col items-center'>
            <h2 className='font-general text-sm uppercase md:text-[10px]'> Welcome To Saroxz</h2>
            <AnimatedTitle title="Disc<b>o</b>ver The World's <br /> L<b>a</b>rgest Shared Adventure
        </div>" containerClass="m-5 !text-black text-center"/>
            <div className="about-subtext">
                <p>The Game of Games begins-your life, now an epic MMORPG</p>
                <p>Saroxz unites every player from countless games and platforms</p>
            </div>
        </div>
        <div id="clip" className='h-dvh w-screen'>
            <div className="mask-clip-path about-image">
                <img
                    src="img/about.webp"
                    alt='Background'
                    className='absolute left-0 top-0 size-full object-cover'
                />
            </div>
        </div>
    </div>
  )
}

export default About
