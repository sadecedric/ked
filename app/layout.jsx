import './globals.css';

export const metadata = {
  title: 'KED | LIONEL PCS LE GOAT',
  description: 'Assistant de la communauté ked',
  icons: {
    icon: '/lionel_pcs.jpeg',
    apple: '/lionel_pcs.jpeg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="font-sans">{children}</body>
    </html>
  );
}

