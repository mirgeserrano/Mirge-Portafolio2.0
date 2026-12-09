import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

const description =
  "Portafolio de Mirgelys Serrano, desarrolladora full stack: proyectos, experiencia y contacto para clientes y empresas.";

export const metadata = {
  metadataBase: new URL("https://mirgelysserrano.com"),
  title: {
    default: "Mirgelys Serrano | Desarrolladora Full Stack",
    template: "%s | Mirgelys Serrano",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Mirgelys Serrano | Desarrolladora Full Stack",
    description,
    type: "website",
    locale: "es_VE",
    images: [{ url: "/og-image.svg", alt: "Mirgelys Serrano Portfolio" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  themeColor: "#1a1523",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${dmSans.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
