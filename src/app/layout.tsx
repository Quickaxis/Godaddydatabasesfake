import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"CloudStack Services | Digital Infrastructure", description:"Domains, hosting, databases and integration services with transparent pricing." };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
