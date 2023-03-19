import NavWrapper from '../components/navbar/nav-wrapper';
import { useSession, signIn } from 'next-auth/react';
import Header from '../components/header/header';

export default function Home() {
  const { data: session } = useSession();
  if (session) {
    return (
      <>
        <div className='bg-light-teal h-screen'>
          <nav className='absolute'>
            <NavWrapper />
          </nav>
          <Header user={session?.user}></Header>
        </div>
      </>
    )
  } else {
    return <button onClick={() => signIn()}>signIn</button>
  }
}
