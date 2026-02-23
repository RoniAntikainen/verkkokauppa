import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export const metadata = {
  icons: {
    icon: "/images/logo/FAVICON.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fi">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
