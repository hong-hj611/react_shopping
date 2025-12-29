import { useEffect, useState, useRef } from 'react'
import styles from './ImgSlider.module.scss'

let images = [
    "imgs/beach01.jpg", "imgs/beach02.jpg", "imgs/beach03.jpg"
  ];
let copyImg = [
  images[images.length -1],
  ...images,
  images[0]
]
const ImgSlider = () => {
  let [index, setIndex] = useState(1);  // 실제 1번째 이미지
  let [isTransitioning, setIsTransitioning] = useState(true);
  let intervalRef = useRef<number | null>(null);

  let startAutoSlide = () => {
    intervalRef.current = setInterval(() => {
      setIndex( k => k + 1 );
      setIsTransitioning(true);
    }, 3000)
  }

  let stopAutoSlide = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
  }

  useEffect( () => {
    startAutoSlide();
    // let interval = setInterval(() => {
    //   setIndex(k => (k + 1) % images.length)
    // }, 3000);

    return () => {
      stopAutoSlide();
      // if(interval) clearInterval(interval)
    }
  },[])

  const handleTransitionEnd = () => {
    if (index === copyImg.length - 1) {
      // 마지막 복제 이미지 → 실제 첫 이미지로 점프
      setIsTransitioning(false);
      setIndex(1);
    } else if (index === 0) {
      // 첫 복제 이미지 → 실제 마지막 이미지로 점프
      setIsTransitioning(false);
      setIndex(copyImg.length - 2);
    }
  };

  useEffect( () => {
    if(!isTransitioning) {
      requestAnimationFrame(() => setIsTransitioning(true));
    }
  }, [isTransitioning]);
  
  return (
    <div className={styles.slideWrap}>
      <div className={styles.slideBox} 
      style={{transform: `translateY(-${index * 500}px)`, transition: isTransitioning ? 'transform 0.8s ease-in-out' : 'none',}} onTransitionEnd={handleTransitionEnd}>
        {copyImg.map((src, i) => (
          <img key={i} src={src} alt={`이미지-${i}`} className={styles.slide} />
        ))}
      </div>
    </div>
  )
}

export default ImgSlider