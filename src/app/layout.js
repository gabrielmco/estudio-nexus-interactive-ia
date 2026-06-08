import './globals.css'
import { Inter } from 'next/font/google'
import Header from '../components/Header';

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Nexus Interactive | Boutique de Software & IA Premium',
  description: 'Estúdio de engenharia de software de elite, inteligência artificial avançada e experiências digitais interativas premium.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        {children}
      </body>
    </html>
  )
}
