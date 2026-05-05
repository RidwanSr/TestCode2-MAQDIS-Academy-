import './globals.css';

export const metadata = {
  title: 'HAHMI Admin Dashboard',
  description: 'Dashboard admin responsif untuk soal kedua.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
