import styles from './style.module.scss';
import { useInView, motion } from 'framer-motion';
import { useRef } from 'react';
import { slideUp, opacity } from './animation';
import Rounded from '../../common/RoundedButton';
export default function Index() {

    const phrase = "Desenvolvemos ecossistemas digitais de alta performance. Aliamos engenharia de precisão com design impecável e inteligência artificial para marcas líderes.";
    const description = useRef(null);
    const isInView = useInView(description)
    return (
        <div ref={description} className={styles.description}>
            <div className={styles.body}>
                <p>
                {
                    phrase.split(" ").map( (word, index) => {
                        return <span key={index} className={styles.mask}><motion.span variants={slideUp} custom={index} animate={isInView ? "open" : "closed"} key={index}>{word}</motion.span></span>
                    })
                }
                </p>
                <motion.p variants={opacity} animate={isInView ? "open" : "closed"}>Nossa abordagem integra design de interface de ponta com infraestrutura escalável, construindo produtos que não apenas funcionam, mas definem novos padrões da indústria.</motion.p>
                <div data-scroll data-scroll-speed={0.1}>
                    <Rounded className={styles.button}>
                        <p>Nossa Abordagem</p>
                    </Rounded>
                </div>
            </div>
        </div>
    )
}
