import { useEffect, useState } from "react"
import axios from "axios"
import { useCart } from './CartContext'
// useCart 공용변수를 가져옴
import type {Product} from '../types/products'
import styles from './Products.module.scss'

const Products:React.FC = () => {
  const [list, setList] = useState<Product[]>([])
  const [error, setError] = useState<string | null>(null)
  const {cart, add, inc, dec} = useCart() // useCart 사용
  useEffect(() => {
    const load = async () =>  {
      try {
        const {data} = await axios.get<Product[]>('products.json');
        // 동일한 방법 간단히~ conset res = await axios.get(); setList(res.data)
        setList(data)
      }catch(err) {
        setError("상품 목록을 불러오지 못함");
        console.error(err);
      }
    }
    load()
  },[])

  // Products.tsx는 제품 정보만 있으므로 공유 키값에서 수량을 가져오기 위해 변수 생성
  const getQty = (id:number) => {
    const found = cart.find(kk => kk.product.id === id)
    return Math.max(found ? found.qty : 0 , 0)
  }

  if(error) return <div style={{color: "red", padding: 20 }}>{error}</div>
  return (
    <div className={styles.products}>
      <h1>PRODUCTS</h1>
      <div className={styles.product_page2}>
        <div className={styles.product_p2Inbox}>
          <div className={styles.product_p2Img1}>
              <img src="imgs/m21_cate0_img1.jpg" alt="img1" />
          </div>
          <div className={styles.product_p2Img2}>
              <img src="imgs/m21_cate0_img2.jpg" alt="img1" />
          </div>
          <div className={styles.product_p2txt1}>
              <h2 style={{fontWeight: 500}}>Signature Scents.<br/>Urban Spirit Nature Soul.</h2>
          </div>
          <div className={styles.product_p2txt2}>
            <h4>"촉촉한 흙, 젖은 나무, 싱그러운 공기 속 깊은 평온함"</h4>
            <p>
                도시 속에서도 자연의 숨결을 느낄 수 있도록 설계 된 VYOR의 시그니처 향 입니다. 비에
                젖은 숲길을 걷는 듯한 자연의 정화감, 그리고 피부와 마음을 채우는 차분하고 깊은 잔향이
                페이셜, 바디, 헤어 전 제품에 은은하게 스며들어 사용자의 일상에 감감적 여운을 남깁니다.
                NMN, 트라넥사믹애씨드, 식물성 성분으로 피부를 채워줍니다.
            </p>
          </div>
        </div>
      </div>                                                  

      <div className={styles.grid}>
        {
          list.map(item => {
            const qty = getQty(item.id)
            return(
              <article key={item.id} className={styles.card}>
                <img src={item.image} alt={item.title} className={styles.imgs} />
                <div className={styles.info}>
                  <h3>{item.title}</h3>
                  <p>{item.price.toLocaleString()}원</p>
                  <p>{item.gallon}</p>
                </div>
                <div className={styles.btns}>
                  { qty === 0 ? (
                    // 담기버튼
                    <button className={styles.addBtn} onClick={()=>add(item, 1)}>담기(상품선택)</button>) 
                  : (
                    // +, - 버튼, 수량 나타내는 태그
                    <div className={styles.btnOutbox}>
                      <button onClick={()=> dec(item.id)} aria-label={'상품 수량 빼기'}>-</button>
                      <span>{qty}</span>
                      <button onClick={()=> inc(item.id)} aria-label={'상품 수량 더하기'}>+</button>
                    </div>
                  )  // 삼항 연산자 end
                  }
                  </div>
              </article>
            )
          })
        }
      </div>
    </div>
  )
}

export default Products