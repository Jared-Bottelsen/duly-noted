import NavWrapper from '../components/navbar/nav-wrapper'
import '../styles/globals.css'

function MyApp({ Component, pageProps }) {
  return (
    <>
      <div className='bg-cream'>
        <nav className='absolute'>
          <NavWrapper />
        </nav>
        <main className='pl-20'>
          <Component {...pageProps} />
        </main>
      </div>

    </>
  )
}

export default MyApp
