import styles from './nav-wrapper.module.scss';
import NavItem from './nav-item/nav-item';
import { MdDashboard, MdNotificationsActive } from 'react-icons/md';
import { ImBullhorn } from 'react-icons/im';

export default function NavWrapper() {
  const menuItems = [
      {
        name: 'dashboard',
        icon: <MdDashboard/>,
      },
      {
        name: 'alerts',
        icon: <ImBullhorn/>,
      },
      {
        name: 'notifications',
        icon: <MdNotificationsActive/>,
      },
    ]
  
  return (
    <>
      <div className={styles['wrapper']}>
        <ul className={styles['menu-item-wrapper']}>
          {menuItems.map((item, index) => {
              return (
                <>
                  <div className={styles['menu-item-wrapper__item']}>
                    <NavItem icon={item.icon} name={item.name}/>
                  </div>
                </>
              );
          })}
        </ul>
      </div>
    </>
  )
}
