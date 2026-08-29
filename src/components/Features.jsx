import React, { useRef, useState } from 'react'
import { TiLocationArrow } from 'react-icons/ti';

const BentoTilt=({children,className=''})=>{  //use children not Children
    const [transformStyle,setTransformStyle]=useState('');
    const itemRef=useRef();
    const handleMouseMove=(e)=>{
        if(!itemRef.current)return; // noCard
        const {left,top,width,height}=itemRef.current.getBoundingClientRect()
        const relativeX=(e.clientX -left)/width;  // 0 → 1  0.5 center
        const relativeY=(e.clientY -top)/height; // 0 → 1   0.5 center

        const tiltX=(relativeY-0.5)*6;
        const tiltY=(relativeX-0.5)*-6;

        const newTransformStyle=`perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.98,0.98,0.98)`;

        setTransformStyle(newTransformStyle)

        /*
        itemRef.current.getBoundingClientRect() 
        give something like
        {
            x: 100,       // distance from left edge of viewport
            y: 200,       // distance from top edge of viewport
            width: 300,   // element’s width
            height: 150,  // element’s height
            top: 200,     // same as y
            right: 400,   // x + width
            bottom: 350,  // y + height
            left: 100     // same as x
        }
            e.clientX → horizontal position of the mouse pointer relative to the viewport’s left edge.
            e.clientY → vertical position relative to the viewport’s top edge.
            perspective(700px), it looks like you’re viewing it from 700px away
        */

    }
    const handleMouseLeave=()=>{
        setTransformStyle('')
    }
    return(
        <div className={className} ref={itemRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
             style={{
                transform:transformStyle
             }}>
            {children}
        </div>
    )
}
const BentoCard=({src,title,description})=>{
    return(
        <div className='relative size-full '>
            <video 
                src={src}
                loop
                muted
                autoPlay
                className='absolute left-0 size-full object-cover object-center pointer-events-none'
                />
            <div className="relative z-10 flex size-full flex-col justify-between
                            p-5 text-blue-50">
                            <div> 
                                <h1 className='bento-title special-font'>{title}</h1>
                                {description &&(
                                    <p className='mt-3 max-w-64 text-xs md:text-base'>{description}</p>
                                )}
                            </div>
            </div>
        </div>
    )
}


const Features = () => {
  return (
    <section id='vault' className='bg-black pb-52'>
        <div className='mx-auto container px-3 md:px-10'> {/* 1rem = 16px*/}
            <div className='px-5 py-32'>
                <p className='font-circular-web text-lg text-blue-50'>
                    Into the Metagame 
                </p>

                <p className='text-blue-50 max-w-md  font-circular-web text-lg opacity-50'>
                    Immerse yourself in a rich and ever-expanding universe where a vibrant array of products coverage into an interconnected overlay experience on your world
                </p>
            </div >
            <BentoTilt className="border-hsla relative mb-7 h-96 w-full overflow-hidden
                            rounded-md md:h-[65vh]">
                                <BentoCard
                                    src="/videos/feature-1.mp4"
                                    title={<>radi<b>n</b>t</>}
                                    description="A cross-platform metagame app, turning your activities acrros
                                                 web2 and web3 games into a rewarding adventure"/>
            </BentoTilt>
            <div id="nexus" className="grid h-[135vh] grid-cols-2 grid-rows-3 gap-7">
                <BentoTilt className="bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2"> {/* rowSpan-2 = merge 2 cells vertically. colSpan-1= merge 1 cells horizontally. */}
                    <BentoCard
                        src="/videos/feature-2.mp4"
                        title={<>zig<b>m</b>a</>}
                        description="An anime and gaming-inspired NFT collection - the IP primed for expansion."
                    />
                </BentoTilt>
                <BentoTilt  className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0"> {/* ms-32 add margin on left ,me-32 add margin on right*/}
                    <BentoCard
                        src="/videos/feature-3.mp4"
                        title={<>N<b>e</b>xus</>}
                        description="A gamifiesd social hub, adding a new dimension of play to social interaction for Web3 comunities."
                    />
                </BentoTilt>
                <BentoTilt className="bento-tilt_1 row-span-1  me-14 md:col-span-1 md:me-0"> 
                    <BentoCard
                        src="/videos/feature-4.mp4"
                        title={<>az<b>u</b>l</>}
                        description=" A cross-world AI Agent - elevating your gameplay to be more fun and productive." 
                    />
                </BentoTilt>
                <BentoTilt className="bento-tilt_2 ">
                    <div className="flex size-full flex-col justify-between bg-violet-300 p-5">
                        <h1 className="bento-title special-font max-w-64 text-black">
                            Mor<b>e</b> Co<b>m</b>ing s<b>o</b>on!
                        </h1>
                        <TiLocationArrow className='m-5 scale-[5] self-end'/>
                    </div>
                </BentoTilt>
                <BentoTilt className="bento-tilt_2 ">
                    <video
                        src="/videos/feature-5.mp4"
                        loop
                        autoPlay
                        muted
                        className='size-full object-cover object-center pointer-events-none'
                        />
                </BentoTilt>
            </div>
        </div>
    </section>
  )
}

export default Features



/*
Default Tailwind spacing scale (partial)
    1 → 0.25rem → 4px

    2 → 0.5rem → 8px

    3 → 0.75rem → 12px

    4 → 1rem → 16px

    5 → 1.25rem → 20px

    6 → 1.5rem → 24px

    7 → 1.75rem → 28px

    8 → 2rem → 32px
 */