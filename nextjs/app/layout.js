export const metadata = {
  title: 'Frame',
  description: 'My app',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
