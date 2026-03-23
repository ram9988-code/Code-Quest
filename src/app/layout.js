import './globals.css';
import Sidebar from '@/components/Sidebar';

export const metadata = {
  title: 'Code Quest — Level Up Your Coding Skills',
  description: 'A gamified coding learning platform. Learn Python, HTML, CSS, JavaScript through interactive challenges, multiplayer battles, and AI-powered tools.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body>
        <div className="app-container">
          <Sidebar />
          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
