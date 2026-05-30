"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import { TestProvider } from "@/contexts/testContext";
import { ListActionProvider } from "@/contexts/listActionContext";
import { AuthProvider } from "@/contexts/authContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container py-3">
          <AuthProvider>
            <Header />
            <main>
              <TestProvider>
                <ListActionProvider>{children}</ListActionProvider>
              </TestProvider>
            </main>
            <Footer />
          </AuthProvider>
        </div>
      </body>
    </html>
  );
}
