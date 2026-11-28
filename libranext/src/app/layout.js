import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

import Navbar from "@/components/Navbar";


export const metadata = {
  title: "LibraNext",
  description: "Le catalogue de la bibliothèque",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-light">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
