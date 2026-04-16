import './globals.css';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Heyman Real Estate Dashboard',
  description: 'AI-powered real estate management platform for Heyman Properties and Investments',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <div className="flex h-screen bg-gray-100">
          {/* Sidebar */}
          <aside className="w-64 bg-white shadow-md p-6 flex flex-col justify-between">
            <div>
              <div className="mb-8 text-center">
                <Image
                  src="/heyman_logo.jpeg"
                  alt="Heyman Real Estate Logo"
                  width={150}
                  height={150}
                  className="mx-auto rounded-full"
                />
                <h1 className="text-xl font-bold text-gray-800 mt-4">היימן נכסים והשקעות</h1>
              </div>
              <nav className="space-y-2">
                <Link href="/" className="flex items-center p-3 text-lg text-gray-700 hover:bg-blue-100 hover:text-blue-700 rounded-md transition-colors duration-200">
                  🏠 דאשבורד
                </Link>
                <Link href="/add-property" className="flex items-center p-3 text-lg text-gray-700 hover:bg-blue-100 hover:text-blue-700 rounded-md transition-colors duration-200">
                  ➕ הוסף נכס
                </Link>
                <Link href="/search-properties" className="flex items-center p-3 text-lg text-gray-700 hover:bg-blue-100 hover:text-blue-700 rounded-md transition-colors duration-200">
                  🔍 חפש נכסים
                </Link>
                <Link href="/settings" className="flex items-center p-3 text-lg text-gray-700 hover:bg-blue-100 hover:text-blue-700 rounded-md transition-colors duration-200">
                  ⚙️ הגדרות
                </Link>
              </nav>
            </div>
            <div className="text-center text-sm text-gray-500">
              © 2026 Heyman AI Platform
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
