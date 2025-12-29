export {}

declare global {
  interface Window {
    kakao: any; // type을 모를때 any로 정의(숫자, 문자열, 함수 등...)
    
  }
}