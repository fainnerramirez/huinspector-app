import { cn } from "@/lib/utils";

export default function Footer() {
    return (
        <div className={cn("w-full py-4 flex justify-center items-center")}>
            <p className={cn("text-sm text-gray-500")}>
                &copy; {new Date().getFullYear()} Avianca Evolutivos. Todos los derechos reservados.
            </p>
        </div>
    )
}