import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "ConsulTOpen",
  description: "Your learning and wellness platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ backgroundColor: "#F7FAFA", margin: 0 }}>
        <Sidebar />
        <Topbar />
        <main
          style={{
            marginLeft: "260px",
            paddingTop: "80px",
            minHeight: "100vh",
          }}
        >
          <div style={{ padding: "24px" }}>
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}