import '../styles/globals.css';
import ProvidersWrapper from './providersWrapper';

export const metadata = {
  title: 'Jared Bottelsen',
  description: 'My Portfolio Website',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <ProvidersWrapper>
        <body className="">{children}</body>
      </ProvidersWrapper>
    </html>
  )
}
