import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/">Главная</Link>
      <Link href='/gallery'>Галерея</Link>
      <Link href='/favorites'>Избранное</Link>
      <Link href="/about">О проекте</Link>
    </header>
  );
}