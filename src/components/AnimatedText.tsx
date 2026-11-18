import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { easing } from "@/lib/motion";

interface AnimatedTextProps {
  text: string; className?: string; delay?: number; staggerDelay?: number;
  animation?: "wave" | "bounce" | "fade" | "slide" | "scale" | "glitch" | "cyber" | "matrix" | "neon" | "scan";
  triggerOnScroll?: boolean;
}
export default function AnimatedText({text,className = "",delay = 0,staggerDelay = .025,animation = "wave",triggerOnScroll = false}: AnimatedTextProps) {
  const ref = useRef(null);
  const visible = useInView(ref,{once:true,margin:"60px"});
  const reduce = useReducedMotion();
  const shown = reduce || !triggerOnScroll || visible;
  const words = text.split(" ");
  const hidden = animation === "scan" ? {opacity:0,clipPath:"inset(0 100% 0 0)"} : animation === "cyber" ? {opacity:0,rotateX:30,y:12} : animation === "slide" || animation === "glitch" ? {opacity:0,x:-12} : animation === "scale" || animation === "neon" ? {opacity:0,scale:.96} : {opacity:0,y:12};
  return <span ref={ref} className={className} aria-label={text}>
    {words.map((word,i) => <span key={i}>{i > 0 && " "}<motion.span aria-hidden="true" className="animated-word inline-block" initial={reduce ? false : hidden} animate={shown ? {opacity:1,x:0,y:0,rotateX:0,scale:1,clipPath:"inset(-20% -2%)"} : hidden} transition={{duration:reduce ? 0 : .3,delay:reduce ? 0 : Math.min(delay,.15)+Math.min(i*staggerDelay,.15),ease:easing.out}}>{word}</motion.span></span>)}
  </span>;
}
