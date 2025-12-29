// .d.ts 화일 => 컴파일시 파일 생성 안함
// 타입스크립트 => js 안정성 => 컴파일 단계에서 에러 표시
// 변수 생성시 타입 지정 => string, number, boolean 등 
// let name:string = "홍길동"  => 정확한 타입지정
// let name = "홍길동"  => 타입추론(자동인식) => 객체는 자동인식 안됨

import type { Products } from './products'

// 장바구니
export interface CartItem {
  product: Product
  qty: number
}

export type Cart = CartItem[]

// 1. import type [Cart, cartItem] from '../types/cart'
// 2. let [item, setItem] = useState<Cart>([])
// 3. .then( (data:Cart) => setItem(data))