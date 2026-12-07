import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/outfit';
import './globals.css';
import { GameProvider } from '../game/GameContext';
import Background from '../components/Background';
import ClickSpark from '../components/reactbits/ClickSpark';

export const metadata: Metadata = {
  title: '2048 Petal',
  description: '2048 Petal: el clásico 2048 con pétalos y girasoles.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#0a0c13',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="select-none font-sans text-slate-100 antialiased">
        <GameProvider>
          <Background />
          <ClickSpark sparkColor="#fbbf24" sparkCount={9} sparkRadius={26} sparkSize={11} duration={520} shape="line" glow={0.5}>
            {children}
          </ClickSpark>
        </GameProvider>
      </body>
    </html>
  );
}
