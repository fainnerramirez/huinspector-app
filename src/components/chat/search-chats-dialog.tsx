import {
    Dialog,
    DialogDescription,
    DialogHeader,
    DialogPanel,
    DialogTitle
} from "@/components/animate-ui/components/headless/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { ChatRepository } from "@/repository/chat.repository";
import type { ChatHU } from "@/types/chat.types";
import { Clock, FileText, Search, X } from "lucide-react";
import { useEffect, useState } from "react";

interface SearchChatsDialogProps {
    open: boolean;
    onClose: (open: boolean) => void;
    onSelectChat: (chat: ChatHU) => void;
}

export function SearchChatsDialog({ open, onClose, onSelectChat }: SearchChatsDialogProps) {
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState<ChatHU[]>([]);
    const [allChats, setAllChats] = useState<ChatHU[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (open) {
            loadAllChats();
        }
    }, [open]);

    const loadAllChats = async () => {
        setLoading(true);
        setError(null);
        try {
            const chats = await ChatRepository.getAllChats();
            setAllChats(chats);
            setSearchResults(chats);
        } catch (err) {
            setError("Error al cargar los chats");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (value: string) => {
        setSearchTerm(value);
        
        if (!value.trim()) {
            setSearchResults(allChats);
            return;
        }

        const searchLower = value.toLowerCase();
        const filtered = allChats.filter(
            (chat) =>
                chat.name.toLowerCase().includes(searchLower) ||
                chat.huContent.toLowerCase().includes(searchLower)
        );
        setSearchResults(filtered);
    };

    const handleSelectChat = (chat: ChatHU) => {
        onSelectChat(chat);
        onClose(false);
        setSearchTerm("");
    };

    const formatTimestamp = (date: Date) => {
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (minutes < 60) return `Hace ${minutes}m`;
        if (hours < 24) return `Hace ${hours}h`;
        if (days === 1) return "Ayer";
        if (days < 7) return `Hace ${days}d`;
        return date.toLocaleDateString();
    };

    const getPreview = (content: string, maxLength: number = 100) => {
        if (content.length <= maxLength) return content;
        return content.substring(0, maxLength) + "...";
    };

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogPanel className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Buscar Chats</DialogTitle>
                    <DialogDescription>
                        Busca entre tus historias de usuario analizadas
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Buscar por nombre o contenido..."
                            value={searchTerm}
                            onChange={(e) => handleSearch(e.target.value)}
                            className="pl-10 pr-10"
                            autoFocus
                        />
                        {searchTerm && (
                            <button
                                onClick={() => handleSearch("")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        )}
                    </div>

                    <div className="max-h-[400px] overflow-y-auto space-y-2">
                        {loading ? (
                            <div className="flex items-center justify-center py-8">
                                <Spinner />
                            </div>
                        ) : error ? (
                            <div className="text-center py-8 text-destructive">
                                {error}
                            </div>
                        ) : searchResults.length === 0 ? (
                            <div className="text-center py-8 text-muted-foreground">
                                {searchTerm
                                    ? "No se encontraron resultados"
                                    : "No hay chats guardados"}
                            </div>
                        ) : (
                            searchResults.map((chat) => (
                                <button
                                    key={chat.id}
                                    onClick={() => handleSelectChat(chat)}
                                    className="w-full text-left p-4 rounded-lg border hover:bg-accent transition-colors group"
                                >
                                    <div className="flex items-start gap-3">
                                        <FileText className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-medium text-sm mb-1 group-hover:text-primary transition-colors">
                                                {chat.name}
                                            </h4>
                                            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                                                {getPreview(chat.huContent)}
                                            </p>
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <Clock className="h-3 w-3" />
                                                {formatTimestamp(chat.timestamp)}
                                            </div>
                                        </div>
                                    </div>
                                </button>
                            ))
                        )}
                    </div>
                </div>

                <div className="flex justify-end mt-4">
                    <Button variant="outline" onClick={() => onClose(false)}>
                        Cerrar
                    </Button>
                </div>
            </DialogPanel>
        </Dialog>
    );
}
