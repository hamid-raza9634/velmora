import "./globals.css";
import Providers from "../components/Providers";

export const metadata = {
  title: "VELMORA PREMIUM WEAR | Style Beyond Ordinary",
  description: "Discover considered everyday fashion for men, women and kids at VELMORA PREMIUM WEAR."
};

export default function RootLayout({ children }) {
  return <html lang="en"><body><Providers>{children}</Providers></body></html>;
}
