import "./globals.css";

export const metadata = {
  title: "Veltrix — Your Discord, Upgraded",
  description: "A powerful, customizable Discord bot built to make your community better.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
