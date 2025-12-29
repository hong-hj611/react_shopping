import VideoSlider from "../com/VideoSlider"
import styles from './Home.module.scss'

const Home = () => {
  let videoClip = [
      {id: 'v1', src: 'video/video_01.mp4', title: 'VYOR', subtitle: "NMN이 피부 세포를 활성화하여 탄력 있는 피부 완성"},
      {id: 'v2', src: 'video/video_02.mp4', title: 'VYOR', subtitle: "비건 시어버터로 풍부한 영양감 전달"},
      {id: 'v3', src: 'video/video_03.mp4', title: 'VYOR', subtitle: "트라넥사믹애씨드로 두피의 민감도를 완화하고 유수분 밸런스 유지"},
      {id: 'v4', src: 'video/video_04.mp4', title: 'VYOR', subtitle: "세라마이드가 피부 장벽을 강화하여 촉촉함 유지"},
  ];
  return (
    <div className={styles.home}>
      <div className={styles.sb}>
        <VideoSlider slides={videoClip}/>
      </div>
    </div>
  )
}

export default Home