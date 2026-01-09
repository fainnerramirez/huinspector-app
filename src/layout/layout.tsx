import Navbar from "@/layout/navbar"
import Footer from "./footer"

interface LayoutProps {
    children: React.ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col">
            <nav className="sticky top-0 z-50 w-full px-4 md:px-8 py-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b animate-in fade-in duration-500">
                <div className="max-w-7xl mx-auto">
                    <Navbar />
                </div>
            </nav>
            <main className="flex-1">
                {children}
            </main>
            <footer className="w-full mt-auto border-t">
                <div className="max-w-7xl mx-auto">
                    <Footer />
                </div>
            </footer>
        </div>
    )
}