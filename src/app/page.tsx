'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('brokerAuth') === 'true';
    if (isAuthenticated) {
      router.push('/portal/dashboard');
    } else {
      router.push('/portal/login');
    }
  }, [router]);

  return null;
}
