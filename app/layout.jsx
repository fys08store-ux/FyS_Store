import './globals.css';
import Footer from './(components)/Footer';
import BackToTop from './(components)/BackToTop';

export const metadata = { 
  title: process.env.NEXT_PUBLIC_SITE_NAME || 'Remate',
  description: 'Encuentra los mejores productos a precios de remate' 
};

export default function RootLayout({ children }){
  return (
    <html lang="es">
      <body>
        <div className="min-h-dvh flex flex-col bg-gray-50">
          {/* Spacer for fixed navbar */}
          <div className="h-16"></div>

          {/* Main Content */}
          <main className="flex-1">{children}</main>

          {/* Footer */}
          <Footer />

          {/* Back to Top Button */}
          <BackToTop />
        </div>
      </body>
    </html>
  );
}
