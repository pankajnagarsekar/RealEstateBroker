'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem('brokerAuth');
    if (!auth && pathname !== '/portal/login') {
      router.push('/portal/login');
    }
    setIsAuthenticated(!!auth);
  }, [pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem('brokerAuth');
    router.push('/portal/login');
  };

  if (!isAuthenticated) {
    return null;
  }

  const navItems = [
    { href: '/portal/dashboard', label: 'Dashboard' },
    { href: '/portal/properties', label: 'Properties' },
    { href: '/portal/clients', label: 'Clients' },
  ];

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link href="/portal/dashboard" className="font-bold mr-4">
                Property Manager
              </Link>
            </div>

            <nav className="hidden md:flex space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-opacity ${
                    pathname === item.href
                      ? 'opacity-100'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="pt-4">{children}</main>
    </div>
  );
}
