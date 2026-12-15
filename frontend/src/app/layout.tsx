import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "WashFlow | Laundry Operations",
  description: "Simplifying Laundry Operations, One Order at a Time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body suppressHydrationWarning className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
