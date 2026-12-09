import type { Metadata } from "next";
import "./style.css";
export const metadata: Metadata = { title: "Focinhos Travessos | Gestão Pet", description: "Gestão de serviços Focinhos Travessos" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
