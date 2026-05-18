import './globals.css';

export const metadata = {
  title: 'OpenClaw Mission Control',
  description: 'Dashboard limpo com office 3D separado, em PT/EN.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
