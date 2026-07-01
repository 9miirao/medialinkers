import type { Metadata } from "next";
import "../styles/globals.css";
import Providers from "../components/Providers";

export const metadata: Metadata = {
  title: "Media Linkers — Pakistan's No. 1 Digital Marketing Agency",
  description:
    "Media Linkers has 17+ years of experience in SEO, Content Marketing, Social Media Marketing, PPC Advertising, Website Design & Development. Since 2008.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

