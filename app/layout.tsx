import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Una Navidad contigo",
  description: "Un pequeño regalo de Navidad, hecho con cariño.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}