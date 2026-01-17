import type { Metadata } from "next";
import "./globals.css";
import { SnackbarProvider } from "../hooks/useSnackbar";

export const metadata: Metadata = {
  title: "IOSH",
  description: "IOSH Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SnackbarProvider>{children}</SnackbarProvider>
      </body>
    </html>
  );
}
