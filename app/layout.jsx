import './globals.css';

export const metadata = { title: process.env.NEXT_PUBLIC_SITE_NAME || 'Remate', description: 'Artículos de remate por secciones' };
export default function RootLayout({ children }){
  return (
    <html lang="es">
      <body>
        <div className="min-h-dvh flex flex-col">
          <header className="border-b sticky top-0 bg-white/80 backdrop-blur z-10">
            <div className="container py-3 flex items-center justify-between">
              <a href="/" className="font-semibold">{process.env.NEXT_PUBLIC_SITE_NAME || 'Remate'}</a>
              <nav className="text-sm text-gray-600 hidden sm:flex gap-4">
                <a href="/admin" className="hover:text-gray-900">Admin</a>
                <a href="/admin/orders" className="hover:text-gray-900">Órdenes</a>
              </nav>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t">
            <div className="container py-6 text-sm text-gray-600">
              © {new Date().getFullYear()} {process.env.NEXT_PUBLIC_SITE_NAME || 'Remate'}
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
