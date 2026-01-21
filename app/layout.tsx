import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DiscoverButton from "./components/DiscoverButton";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <DiscoverButton />
         <Footer />
      </body>
    </html>
  );
}
