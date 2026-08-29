import {React, useState, useRef, useEffect} from "react";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap/gsap-core";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

const Hero=()=>{
    const [currentIndex,setCurrentIndex]=useState(1);
    const [hasClicked,setHasClicked]=useState(false);
    const [isLoading,setisLoading]=useState(true);
    const [loadedVideos,setLoadedVideos]=useState(0);

    const totalVideos=4;
    const nexVideoRef=useRef(null);
    //const upcomingVideos=(currentIndex%totalVideos)+1;

    const handleLoadedVideo=()=>{
        setLoadedVideos(prev=>prev+1);
        //console.log("loaded videos count :",loadedVideos)
    }
    const handleMinClick=()=>{
        setHasClicked(true);
        setCurrentIndex(prev=>(prev%totalVideos)+1);
        //console.log("current index",currentIndex)
    }
    const getVideoSource=(index)=>`videos/hero-${index}.mp4`;

    useEffect(()=>{
        if(loadedVideos===totalVideos-1){
            setisLoading(false);
        }
    },[loadedVideos])
    useGSAP(()=>{
        if(hasClicked){
            gsap.set("#next-video",{visibility:"visible"});
            gsap.to("#next-video",{// used to scale up the max video from 0 to 1
                transformOrigin:"center center",
                scale:1,
                width:"100%",
                height:"100%",
                duration:1,
                ease:"power1.inOut",
                onStart:()=>nextVideoRef.current.autoPlay(),
            });
            gsap.from("#current-video",{//used to scale up the minvideo from 0-50
             transformOrigin:"center center",
             scale:0,
             duration:1.5, 
             ease:'power1.in',
             onStart:()=>nextVideoRef.current.autoPlay(),  
            });
        }
    },{dependencies:[currentIndex],revertOnUpdate:true})//like useEffect
    useGSAP(()=>{
        gsap.set('#video-frame',{
            clipPath:"polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)",
            borderRadius:"0 0 40% 10%"
        })
        gsap.from('#video-frame',{
            clipPath:'polygon(0% 0%,100% 0%,100% 100%, 0% 100%)',
            borderRadius:"0 0 0 0",
            duration:1.5,
            ease:'power1.inOut',
            scrollTrigger:{
                trigger:'#video-frame',
                start:'center center',
                end:'bottom center',
                scrub:true,//link scroll to aniimation progress
            }
        })
    })
    const WatchTrailer=(url)=>{
        try {
            if (!url.startsWith("http")) throw new Error("Invalid URL");
            window.open(url, "_blank", "noopener,noreferrer");
        } 
        catch (err) {
            console.error("Navigation error:", err.message);
            alert("Could not open the site.");
        }
    }
    return(
        <div id="hero" className="relative h-dvh w-screen overflow-x-hidden">
            {isLoading && (
                <div className="flex-center absolute overflow-hidden z-[100] h-dvh w-screen bg-violet-50">
                    <div className="three-body">
                        <div className="three-body__dot"></div>
                        <div className="three-body__dot"></div>
                        <div className="three-body__dot"></div>
                    </div>
                </div>
            )}
            <div id="video-frame" className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75">{/*video frame + texts +buttons*/}
                <div>{/*have video-bg minvideo*/}
                    <div className="mask-clip-path absolute absolute-center 
                                    z-50 size-64 cursor-pointer 
                                    overflow-hidden rounded-lg">{/* mask-clip-path is a custom class you see it in index.css @layer utilities*/}
                        <div onClick={handleMinClick} className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100">{/*Small video card*/}
                            <video 
                                ref={nexVideoRef} 
                                id="current-video"
                                src={getVideoSource((currentIndex%totalVideos)+1)}
                                loop
                                muted
                                className="size-64 origin-center scale-150 object-cover rounded-lg object-center pointer-events-none "
                                onLoadedData={handleLoadedVideo}
                            />
                        </div>
                    </div>
                    <video  
                        ref={nexVideoRef}
                        src={getVideoSource(currentIndex)}
                        loop 
                        autoPlay
                        muted
                        id="next-video"
                        className="absolute absolute-center invisible z-20 object-cover object-center size-64 rounded-lg "
                        onLoadedData={handleLoadedVideo}
                    />
                    <video 
                        ref={nexVideoRef}
                        src={getVideoSource(currentIndex===totalVideos-1 ? 1:currentIndex)}
                        muted
                        autoPlay
                        loop
                        className="absolute left-0 top-0  size-full object-cover object-center pointer-events-none"
                        onLoadedData={handleLoadedVideo}
                    />
                </div>
                <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75">
                    G<b>a</b>ming
                </h1>
                <div className="absolute left-0 top-0 z-40 size-full ">
                    <div className="mt-16 px-5 sm:px-10 sm:mt-24">
                        <h1 className="special-font hero-heading text-blue-100">
                            redifi<b>n</b>e
                        </h1>
                        <p className="mb-2 sm:mb-5 max-w-64 font-robert-regular leading-5 sm:leading-none text-blue-100">Enter the Metagame Layer<br/>Unleash the Play Economy</p>
                        <Button id="watch-trailer" title="Watch Trailer" leftIcon={<TiLocationArrow />}
                                 containerClass="!bg-yellow-300 hover:!bg-blue-50 flex-center gap-1 "
                                 onClick={()=>{WatchTrailer("https://youtu.be/x1_-btXPWpc?si=vz1bD2HdAv7Flinf")}}/>{/* props */}
                    </div>
                </div>
            </div>
            <h1 className="special-font hero-heading  absolute bottom-5 right-5  text-black">
                G<b>a</b>ming
            </h1>            
        </div>
    )
}
export default Hero