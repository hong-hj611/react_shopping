// 공유컴포넌트~

import { useState, createContext, useContext } from 'react'
// createContext : 전역 상태(공용저장소)를 만드는 훅,
// aaa.Provider : 값을 저장, useContext(aaa) 값을 꺼냄
import type { ReactNode } from 'react'
import type { Product } from '../types/products'
import type { Cart } from '../types/cart'

export interface CartContextValue {
  cart: Cart
  add : (p: Product, qty?: number ) => void  // 상품추가
  inc : (id: number) => void  // 1씩 증가
  dec : (id: number) => void  // 1씩 감소
  remove : (id: number) => void // 상품삭제
  clear : () => void  // 장바구니 비우기
  totalCount : number
  totalPrice : number
}
// 공유변수 생성
const CartCtx = createContext<CartContextValue | null>(null);

const CartContext: React.FC<{children : ReactNode}> = ({children}) => {  // 부모의 모든것을 전달 받고자 할때 children 속성(ReactNode)사용
  const [cart, setCart] = useState<Cart>([])
  // 상품 선택 함수
  const add = (p: Product, qty: number=1) => {
    setCart( (item) => {
      const found = item.find(kk => kk.product.id === p.id);
      console.log(found)
      if(found) {
        return item.map(
          bb => bb.product.id === p.id ? {...bb, qty: bb.qty + Math.max(1, qty) }: bb
        )
      }
      return [...item, {product: p, qty: Math.max(1, qty)}]
    })
  }

  // 수량 증가 
  const inc = (id: number) => {
    setCart( item => item.map( kk => kk.product.id === id ? {...kk, qty: kk.qty + 1} : kk) );
  }
  // 수량 감소 
  const dec = (id: number) => {
    setCart( item => item.map( kk => kk.product.id === id ? {...kk, qty: Math.max(1, kk.qty - 1)} : kk) );
  }
  // 선택 상품 삭제
  const remove = (id: number) => {
    setCart( item => item.filter( kk => kk.product.id !== id ));
    // filter => 걸러주는 역할 (kk.product.id !== id) 같지 않은 것만 돌려주면 삭제가 된다
  }
  // 장바구니 비우기
  const clear = () => setCart([]);  // 초기값으로 배열을 비움

  let totalCount = 0;
  let totalPrice = 0;

  cart.forEach( item => {
    totalCount += item.qty;
    totalPrice += item.qty * item.product.price
  })

  const value:CartContextValue = {
    
    cart, add, inc, dec, remove, clear, totalCount, totalPrice
    // 객체정의시 키와 키값이 같은 경우 하나만 쓰면된다
    // useContext(CartCtx.totalCount) => 사용방법
  }
  return (
    <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
  )
}

export default CartContext

export const useCart = () => {
  const ctx = useContext(CartCtx) // 공용변수의 모든 값을 ctx에 넣음
  if(!ctx) throw new Error("공용변수의 값을 받지 못함")
  return ctx
}