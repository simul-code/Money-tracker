import './globals.css';
import { Toaster } from 'react-hot-toast';
import AppShell from '@/components/AppShell';
import AnnouncementModal from '@/components/AnnouncementModal';

export const metadata = {
  title: 'KING777 — প্রিমিয়াম অনলাইন ক্যাসিনো (ডেমো)',
  description:
    'KING777 এক্সট্রিম সিমুলেশন ক্যাসিনো স্লট ওয়েবসাইট ডেমো। সব ব্যালান্স ও লেনদেন ভান। ডিপোজিট ও উত্তোলন ১০ মিনিট পর স্বয়ংক্রিয়ভাবে সম্পন্ন হয়।',
};

export const viewport = {
  themeColor: '#0a0908',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body className="font-sans antialiased">
        <AppShell>
          {children}
          <AnnouncementModal />
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: '#151214',
                color: '#fff',
                border: '1px solid rgba(245,197,24,0.45)',
                boxShadow: '0 0 24px rgba(245,197,24,0.25)',
                fontWeight: 600,
              },
              success: { iconTheme: { primary: '#f5c518', secondary: '#0a0908' } },
            }}
          />
        </AppShell>
      </body>
    </html>
  );
}
