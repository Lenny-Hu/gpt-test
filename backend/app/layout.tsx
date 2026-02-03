import "./globals.css";

export const metadata = {
  title: "Core Ledger Admin",
  description: "Backend admin shell powered by Next.js + Tailwind."
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en">
    <body className="min-h-screen bg-slate-50 text-slate-900">{children}</body>
  </html>
);

export default RootLayout;
