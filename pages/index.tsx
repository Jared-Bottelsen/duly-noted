import NavWrapper from '../components/navbar/nav-wrapper';
import { useSession, signIn } from 'next-auth/react';
import Header from '../components/header/header';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

export default function Home() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!session) {
      router.push('/signin')
    }
  });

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
  }
}
