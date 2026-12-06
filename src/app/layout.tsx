import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "GoDaddy Services Demo | Domains, Hosting & Cloud",
  description: "Independent showcase for domain, hosting, database and digital setup services. Not affiliated with GoDaddy, Inc.",
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
