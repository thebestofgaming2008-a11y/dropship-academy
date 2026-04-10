// This is the layout file for the Next.js application
import './globals.css';

export const metadata = {
  title: 'Dropship Academy',
  description: 'Learn how to succeed in dropshipping',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}