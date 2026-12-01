import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/components/cart/CartProvider'

const display = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-display', weight: ['500', '600', '700'] })
const sans = DM_Sans({ subsets: ['latin'], variable: '--font-sans', weight: ['400', '500', '600', '700'] })
export const metadata: Metadata = { title: 'Men of Value — Built with intention', description: 'A considered wardrobe for the modern man.' }
export const viewport: Viewport = { colorScheme: 'light', themeColor: '#f1eee8' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className="bg-background"><body className={`${display.variable} ${sans.variable}`}><CartProvider>{children}</CartProvider>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html> }
