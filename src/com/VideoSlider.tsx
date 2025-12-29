import { useEffect, useState, useRef } from "react"
import styles from './VideoSlider.module.scss'

interface Slide {
  id: string
  src: string
  title: string
  subtitle?: string
}
interface Props {
  slides: Slide[]
  autoplay?: boolean
  intervalMs?: number
}

const VideoSlider:React.FC<Props> = ({slides, intervalMs=6000, autoplay=true}) => {
  let [index, setIndex] = useState(0);
  let timerRef = useRef<number | null>(null);
  // 타입스크립트에서 useRef<> 사용할때 변수의 타입지정시 문법 (null만 들어오는게 아닌경우)
  useEffect( () => {
    if( !autoplay ) return;
    timerRef.current = window.setInterval(() => {
      setIndex(k => (k + 1) % slides.length)
    }, intervalMs);

    return () => {
      if(timerRef.current) window.clearInterval(timerRef.current)
      // 타입스크립트는 값이 있는지 확인후에 true이어야 실행 (if문 사용할것)
    }
  },[slides.length, intervalMs, autoplay])

  let kkk = slides[index]

  // const nextSlide = () => {
  //   setIndex((prevIndex) => (prevIndex + 1) % slides.length);
  // };
  // const prevSlide = () => {
  //   setIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  // };

  return (
    <div className={styles.videoslider}>
      <video 
        key={kkk.id}
        className={styles.video}
        src={kkk.src}
        autoPlay muted loop 
        playsInline  // 모바일 환경에서 강제 전환(이미지 확대) 되는것 막기
      />
      <div className={styles.overlay} key={kkk.src}>
        <h2 className={styles.title}>{kkk.title}</h2>
        <p className={styles.subtitle}>{kkk.subtitle}</p>
      </div>
    </div>
  )
}

export default VideoSlider