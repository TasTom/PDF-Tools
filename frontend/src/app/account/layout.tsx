import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compte',
  description: 'Profil, quota quotidien et déconnexion de votre compte Warult PDF.',
  robots: { index: false, follow: false },
};

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
