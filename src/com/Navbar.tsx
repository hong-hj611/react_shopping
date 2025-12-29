// Navbar
import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.scss'

const Navbar = () => {
  let menus = [
    {name: "Home", path:"/home"},
    {name: "Products", path:"/products"},
    {name: "Cart", path:"/cart"},
    {name: "Contact", path:"/contact"},
    {name: "Company", path:"/company"},
  ]
  return (
    <header className={styles.header}>
      <div className={styles.logo}><img src="./imgs/logo2.png" alt="로고" /></div>
      <nav className={styles.nav}>
        <ul className={styles.menuList} >
          {
            menus.map( (item) => (
              <li key={item.path}> 
              {/* map 돌릴때 대장에게 반드시 key넣어줘야 한다 */}
                <NavLink to={item.path} className={({isActive}) => isActive ? styles.active : undefined}>{item.name}</NavLink>
                {/* 클릭할때 클릭된것에 className 붙이기 위해 함수로 설정 */}
              </li>
            ))
          }
        </ul>
      </nav>
    </header>
  )
}

export default Navbar