import { AppSidebar } from "@/components/app/app-sidebar";

export default function LayoutSidebar({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen w-full">
            <AppSidebar />
            <main className="flex-1 overflow-auto">
                {children}
            </main>
        </div>
    )
}