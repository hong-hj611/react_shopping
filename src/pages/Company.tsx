import { useEffect, useState } from "react"
import axios from "axios"
import type { WeatherAPI, WeatherData } from "../types/weather"
import styles from './Company.module.scss'

const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;
const KAKAO_KEY = import.meta.env.VITE_KAKAOMAP_KEY;

const Company = () => {
  // 훅 사용할때 타입스크립트 타입을 정의해 줄때 <>태그를 이용해 정의해준다
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [time, setTime] = useState<string>("")


  if (!KAKAO_KEY || !API_KEY) {
    return <p>환경변수가 설정되지 않았습니다</p>
  }

  useEffect( () => {
    const updateTime = () => {
      const now = new Date();
      // toLocaleString() 함수 내용 세팅
      const formatTime = now.toLocaleString('ko-KR', {year: 'numeric', month: 'long', day: 'numeric', weekday: 'long', hour: '2-digit', minute: '2-digit'});
      setTime(formatTime);
    }
    updateTime();
    const timer = setInterval( updateTime, 60000);

    return () => clearInterval(timer);
  },[]); // 날짜, 시간 구하기

  useEffect( () => {
    // 나의 현재 위치를 알려줌 (window가 지원함)
    navigator.geolocation.getCurrentPosition(
      async pos => {
        const { latitude,  longitude } = pos.coords;

        // let latitude =  37.317578;
        // let longitude = 126.837895;
console.log(longitude)        
        // pos.coords의 많은 속성중에 { latitude, longitude }만 사용할것이다
        try {
          const {data} = await axios.get<WeatherAPI>( `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric&lang=kr`);
          // const {data} = await axios.get<WeatherAPI>( `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric&lang=kr`);
          // axios.get으로 오픈웨더 접속주소 가져와 변수명 및 추가내용 넣기 => 접속 결과로 받아진 속성중에서 {data}만 사용할것이다
          const reData: WeatherData = {
            city: data.name, 
            temp: data.main.temp, 
            icon: data.weather[0].icon, 
            desc: data.weather[0].description
          };
          setWeather(reData);
        }catch {
          setError("위치 정보를 가져올 수 없습니다")
        }
        //카카오맵 가져오기 (자바스크립트에서 구현하고 있음)
        if (document.getElementById('kakao-map-script')) return;

        const script = document.createElement("script");
        script.id = 'kakao-map-script'
        script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_KEY}&autoload=false`;
        // 스크립트 생성해서 src에 카카오디벨로퍼의 주소 복사해서 넣고 키값 변수 변경하고 autoload=false 넣어주기
        script.async = true;
        
        script.onload = () => {
          // 카카오맵 마커생성
          window.kakao.maps.load( () => {
            const mapContainer = document.getElementById('map') as HTMLElement
            const mapOption = { 
                center: new window.kakao.maps.LatLng(latitude, longitude), // 지도의 중심좌표
                level: 3 // 지도의 확대 레벨
            };
            const map = new window.kakao.maps.Map(mapContainer, mapOption); // 지도를 생성합니다

            // 마커가 표시될 위치입니다 
            const markerPosition  = new window.kakao.maps.LatLng(latitude, longitude); 

            // 마커를 생성합니다
            const marker = new window.kakao.maps.Marker({
                position: markerPosition
            });

            // 마커가 지도 위에 표시되도록 설정합니다
            marker.setMap(map);
          })  // 카카오 load end
        }; // 스크립트 onload end

        document.body.appendChild(script);
      },
      err => {
        console.log(err);
        setError("위치 정보를 가져올 수 없습니다")
      } // pos end
    )
  },[]);  // useEffect end

  if(error) return <p className={styles.error}>{error}</p>
  if( !weather ) return null
  return (
    <div className={styles.weather}>
      <section id="contactUs" className={styles.contactUs}>
          <div className={styles.contactUs_text}>
              <h1>CONTACT US</h1>
              <p>
                  If you have any questions about Freqty, don't hesitate
                  to reach out to us!
              </p>
          </div>
          <div id="map" className={styles.contactUs_map}>지도가 나타날 자리</div>
          <div className={styles.contactUs_grid}>
              <div className={`${styles.grid1}  ${styles.grid}`}>
                  <h5>LOCATION</h5>
                  <p>서울시 서초구 논현로 87</p>
              </div>
              <div id="weather" className={`${styles.grid2} ${styles.grid}`}>
                  <h5>대한민국 서울</h5>
                  <div className={styles.weather_info}>
                      <p><img src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`} alt="" /></p>
                      <p>{weather.desc}</p>
                  </div>
              </div>
              <div className={`${styles.grid3} ${styles.grid}`}>
                  <h5>E-MAIL</h5>
                  <p>vyor@vyor.co.kr</p>
              </div>
              <div className={`${styles.grid4} ${styles.grid}`}>
                  <h5>TEL</h5>
                  <p>02-123-4567</p>
              </div>
              <div className={`${styles.grid5} ${styles.grid}`}>
                  <h5>TIME</h5>
                  <p>{time}</p>
              </div>
          </div>
      </section>

      {/* <div className={styles.info}>
        <h2>오늘의 현재 날씨</h2>
        <p>{time}</p>
        <div className={styles.datas}>
          <div>
            <p>{weather.city}</p>
            <p>{weather.temp}℃</p>
          </div>
          <div>
            <p><img src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`} alt="" /></p>
            <p>{weather.desc}</p>
          </div>
        </div>
      </div>
      <div id="map" className={styles.contactUs_map}>지도가 나타날 자리</div> */}
    </div>
  )
}

export default Company