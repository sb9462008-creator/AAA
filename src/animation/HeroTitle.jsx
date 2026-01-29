import {motion, useScroll, useTransform} from 'framer-motion'
import { useRef } from 'react'


function HeroTitle() {
    const { scrollYProgress } = useScroll();
    const y = useTransform(
        scrollYProgress,
        [0, 0.3],
        [0, 120]
    )
    const opacity = useTransform(scrollYProgress, [0, 0.05],
    [1, 0]);
    const scale = useTransform(
        scrollYProgress,
        [0, 0.3],
        [1, 0.95]);
    return (
        <motion.div 
        style={{y, opacity, scale,}}>
            <img src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/68f9d7348dd3f4143e494702_auriga-logo-white.svg" alt="" />
        </motion.div>
    )
}

export default HeroTitle;