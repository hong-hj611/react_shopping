//
import { useCart } from './CartContext'
import styles from './Cart.module.scss'

const Cart:React.FC = () => {
  const { cart, inc, dec, remove, clear, totalCount, totalPrice } = useCart()

  if (cart.length === 0) { // 장바구니 비어있다면
    return (
      <div className={styles.message}>
        <h1>장바구니</h1>
        <h3>선택된 상품이 없습니다</h3>
        <img src="imgs/basket.svg" alt="카트이미지" />
      </div>
    )
  }
  return (
    <section className={styles.wrap}>
    <h1>장바구니</h1>
    <div className={styles.cart}>
      
      <ul>
        {
          cart.map( item => (
            <li key={item.product.id} className={styles.product}>
              <img src={item.product.image} alt={item.product.title} />
              <div className={styles.info}>
                <h3>{item.product.title}</h3>
                <h4>{(item.qty * item.product.price).toLocaleString()}원</h4>
                <div className={styles.btnOutbox}>
                  <button onClick={()=> dec(item.product.id)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={()=> inc(item.product.id)}>+</button>
                </div>
                <button className={styles.delBtn} onClick={()=> remove(item.product.id)}>상품삭제</button>
              </div>
            </li>
          ))
        }
      </ul>
      <div className={styles.total}>
        <div>총수량 : {totalCount}개</div>
        <div>총금액 : {(totalPrice).toLocaleString()}원</div>
        <button onClick={()=> clear()}>전체 삭제</button>
      </div>
    </div>
  </section>
  )
}

export default Cart