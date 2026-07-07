import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import "./globals.scss";

export const metadata = {
  title: "EmAI",
  description: "AI emotional reflection assistant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="layout">
          <Header />

          <main className="layout__main">
            {children}
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}