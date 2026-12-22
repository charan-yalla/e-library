import { GeistSans } from "geist/font/sans";
import "./style.css";
export const metadata = {
  title: "E-Library | JNTUH Engineering Resources",
  description:
    "Explore JNTUH engineering notes, study materials and previous papers by branch and semester.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.className} suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.classList.toggle('dark',localStorage.theme==='dark')}catch{}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
