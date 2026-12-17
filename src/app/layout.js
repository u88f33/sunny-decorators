import "./globals.css";
import Header from "@/layout/header/Header";
import Footer from "@/layout/footer/Footer";
import Container from "@/layout/Container/Container";
import { ThemeProvider } from "@/context/ThemeContext";
import { lora, jakarta } from "@/fonts";

export const metadata = {
  title: "Sunny Decorators - Decoration and Catering",
  description: "Sunny Decorators provides professional event decoration and catering services in Pakistan. We specialize in wedding decorations, floral arrangements, stage decoration, lighting, tents, and corporate events. With over 20 years of experience, we help make every event memorable with quality services and beautiful arrangements.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${jakarta.variable} h-full antialiased dark`}
    >
      <body className="min-h-full white dark:bg-black">
      <ThemeProvider>
        <Header />
        <Container>
          { children }
        </Container>
        <Footer />
      </ThemeProvider>
      </body>
    </html>
  );
}
