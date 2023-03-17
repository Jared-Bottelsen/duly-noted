import styles from './nav-item.module.scss';

export default function NavItem(props) {
  return (
    <>
      <li onClick={props?.clickEvent} className={styles['nav-item']}>
        <p className={styles['nav-item__icon']}>{props.icon}</p>
        <p className={styles['nav-item__text']}>{props.name}</p>
      </li>
    </>
  );
}
