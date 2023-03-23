import styles from './nav-wrapper.module.scss';
import NavItem from './nav-item/nav-item';
import { MdDashboard, MdNotificationsActive } from 'react-icons/md';
import { ImBullhorn } from 'react-icons/im';
import { RiLogoutBoxFill } from 'react-icons/ri';
import { signOut } from 'next-auth/react';

export default function NavWrapper() {
  const menuItems = [
    {
      name: 'dashboard',
      icon: <MdDashboard />,
    },
    {
      name: 'alerts',
      icon: <ImBullhorn />,
    },
    {
      name: 'notifications',
      icon: <MdNotificationsActive />,
    },
    {
      name: 'logout',
      icon: <RiLogoutBoxFill />,
    },
  ]

  return (
    <>
      <div className={`${styles['wrapper']} glass-bg-border`}>
        <ul className={styles['menu-item-wrapper']}>
          {menuItems.map((item, index) => {
            const isLogout: boolean = item.name === 'logout';
            return (
              <div
                key={index}
                className={`
                  ${styles['menu-item-wrapper__item']}
                  ${isLogout ? 'mt-auto' : ''}
                `}
              >
                <NavItem clickEvent={isLogout ? signOut : null} icon={item.icon} name={item.name} />
              </div>
            );
          })}
        </ul>
      </div>
    </>
  )
}
