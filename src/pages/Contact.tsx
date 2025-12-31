// import ImgSlider from '../com/ImgSlider';
import styles from './Contact.module.scss';

const Contact = () => {

  return (
    <>
    <div className={styles.contact}>
        <section id="contact_2" className={styles.contact_2}>
            <h1>CONTACT US</h1>
            <div className={styles.con2_outBox}>
                <div className={styles.con2_LeftBox}>
                    <div className={styles.con2_ImgBox}>
                        <img src="imgs/m51_img.jpg" alt="con문의사진" />
                        <img
                            className={styles.conLog}
                            src="imgs/logo2.png"
                            alt="con로고"
                        />
                        <h3><span>VYOR</span>에게 지금 바로 문의하세요.</h3>
                    </div>
                </div>

                <div className={styles.con2_RightBox}>
                    <div className={styles.con2_Right_InBox}>
                        <p>이름</p>
                        <input type="text" />

                        <p>이메일</p>
                        <input type="text" />

                        <p>연락처</p>
                        <input type="text" />

                        <p>제목</p>
                        <input type="text" />

                        <p>내용</p>
                        <textarea></textarea>
                    </div>

                    <div id="conBtnTxt" className={styles.conBtnTxt}>
                        <p>Inquiry</p> 
                        <span><img src="imgs/btnMore_arr2.png" alt="화살표"/></span>
                    </div>
                </div>

                {/* <!-- 빈박스 --> */}
                {/* <div className={styles.con2_bottomBox}></div> */}
            </div>
        </section>

        {/* <!-- 팝업창 구조 --> */}
        {/* <div id="popupOverlay">
            <div className={styles.popupBox}>
                <div className={styles.popupClose}>×</div>

                <p>고객님의 문의가 정상적으로 등록되었습니다.</p>
                <p>담당자가 내용을 확인 후 빠르게 연락드리겠습니다.</p>
                <br />
                <h2>VYOR에 관심 가져주셔서 진심으로 감사드립니다.</h2>
            </div>
        </div> */}
      </div>
    </>
  )
}

export default Contact