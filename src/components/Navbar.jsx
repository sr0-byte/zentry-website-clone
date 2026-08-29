import React, { useEffect, useRef, useState } from 'react'
import Button from './Button';
import { TiLocationArrow } from 'react-icons/ti';
import { useLocation, useWindowScroll } from 'react-use';
import gsap from 'gsap/all';
import { useNavigate  } from 'react-router-dom';
const Navbar = () => {
    const navItems=[
        {title:'Nexus',id:'nexus'},
        {title:'Vault',id:'vault'},
        {title:'Prologue',id:'story'},
        {title:'About',id:'about'},
        {title:'Contact',id:'contact'},
    ];
    const navContainerRef=useRef(null);
    const audioElementRef=useRef(null);
    const [isAudioPlaying,setAudioPlaying]=useState(false);
    const [isIndicatorActive,setIndicatorActive]=useState(false);
    const [previousScrollY,setPreviousScrollY]=useState(0);
    const [isNavVisible,setNavVisible]=useState(true);
   
    const navigate=useNavigate();
    const location=useLocation();
    const Goto= (id) => {
        if(location.pathname !=='/'){
            navigate('/');
            setTimeout(()=>{
                const section=document.getElementById(id);
                if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                } else {
                    console.warn(`No section found with id="${id}"`);
                }
            },100);
        }else{
            const section=document.getElementById(id);
                if(section) {
                    section.scrollIntoView({ behavior: "smooth" });
                } else {
                    console.warn(`No section found with id="${id}"`);
                }
            }
    };

    const {y:currentScrollY}=useWindowScroll();//hook and destructures the y value (vertical scroll) and renames it to currentScrollY.

    useEffect(()=>{
        if(currentScrollY===0){
            setNavVisible(true);
            navContainerRef.current.classList.remove('floating-nav');
        }
        else if(currentScrollY>previousScrollY){
            setNavVisible(false);
            navContainerRef.current.classList.add('floating-nav');
        }
        else if(currentScrollY<previousScrollY){
            setNavVisible(true);
            navContainerRef.current.classList.add('floating-nav'); 
        }
        setPreviousScrollY(currentScrollY);
    },[currentScrollY])
    useEffect(()=>{
        gsap.to(navContainerRef.current,{
            y:isNavVisible ? 0 :-100,
            opacity:isNavVisible?"1":"0",
            duration:0.2,
            ease:"power3.out",
        })
    },[isNavVisible])

    const toggleAudioIndicator=()=>{
        setAudioPlaying(prev=>!prev);
        setIndicatorActive(prev=>!prev);
    }

    useEffect(()=>{
        if(isAudioPlaying){
            audioElementRef.current.play();
        }else{
            audioElementRef.current.pause();
        }
    },[isAudioPlaying])

  return ( //inset-0  sets top: 0; right: 0; bottom: 0; left: 0 fills parent completeley;
    <div 
        ref={navContainerRef} 
        className="fixed inset-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6">
            <header className="absolute top-1/2 w-full -translate-y-1/2">
                <nav className="flex items-center justify-between p-4">
                    <div onClick={()=>{Goto("hero")}} className='flex items-center gap-7'>
                        <img src="/img/logo.png" alt="logo" className='w-10 cursor-pointer' />
                        <Button id="product-button" title="Products"
                                containerClass="bg-blue-50 sm:flex hidden items-center justify-center gap-1" rightIcon={<TiLocationArrow/>}
                                onClick={()=>{Goto("vault")}}/>
                        
                    </div>
                    <div className="flex h-full items-center">
                        <div className='hidden md:block'>
                            {
                                navItems.map((item,i)=>(
                                    <button key={i} onClick={()=>Goto(item.id)} className='nav-hover-btn'>{item.title}</button>
                                ))
                            }
                        </div>
                        <button  className='relative ml-10 flex items-center space-x-0.5 group ' onClick={toggleAudioIndicator} >
                            {/** space-x-0.5 Add  tiny horizontal gap (2px ie 0.125rem) between flex children.*/}
                            <audio ref={audioElementRef}  src="/audio/loop.mp3"className='hidden' loop />
                            {
                                [1,2,3,4].map((bar)=>(
                                    <div key={bar} className={`indicator-line ${isIndicatorActive ? "active" : " "}`} 
                                         style={{animationDelay:`${0.1*bar}s`}}
                                    />
                                ))
                            }
                        </button>
                    </div>
                </nav>
            </header>
    </div>
  )
}

export default Navbar
