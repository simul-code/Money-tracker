import './globals.css';
import { Toaster } from 'react-hot-toast';
import AppShell from '@/components/AppShell';

export const metadata = {
  title: 'TakaBondhu — Premium Casino Slots (Demo)',
  description:
    'Extreme-simulation casino slot website demo. All funds are fake and for presentation only. Transactions auto-credit after a 10-minute simulated delay.',
};

export const viewport = {
  themeColor: '#05070e',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AppShell>
          {children}
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: '#0d1426',
                color: '#fff',
                border: '1px solid rgba(245,197,24,0.45)',
                boxShadow: '0 0 24px rgba(245,197,24,0.25)',
                fontWeight: 600,
              },
              success: { iconTheme: { primary: '#f5c518', secondary: '#05070e' } },
            }}
          />
        </AppShell>
      </body>
    </html>
  );
}
