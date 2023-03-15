"use client";
import NavWrapper from '../components/navbar/nav-wrapper';
import { useSession, signIn, signOut } from 'next-auth/react';

export default function Home() {
  const { data: session } = useSession();
  console.log(session);
  return (
    <>
      <div className='bg-cream'>
        <nav className='absolute'>
          <NavWrapper />
          <button onClick={() => signIn()}>signIn</button>
          <button onClick={() => signOut()}>signOut</button>
        </nav>
      </div>
    </>
  )
}
