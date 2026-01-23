import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogTitle
} from "@/components/animate-ui/components/headless/dialog";
import { HuInspectorLogo } from "@/components/icons/hu-inspector-logo";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useAppTour } from "@/hooks/use-app-tour";
import { cn } from "@/lib/utils";
import { ChatRepository } from "@/repository/chat.repository";
import { useChatHistoryStore } from "@/store/chat-history-store";
import { useHuStore } from "@/store/huinspector-store";
import type { ChatHU } from "@/types/chat.types";
import { Clock, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimateIcon } from "../animate-ui/icons/icon";
import { Plus } from "../animate-ui/icons/plus";
import { Route } from "../animate-ui/icons/route";
import { Search } from "../animate-ui/icons/search";
import { SearchChatsDialog } from "../chat/search-chats-dialog";
import { Spinner } from "../ui/spinner";

export function AppSidebar() {

  const { setHUState, setCurrentChat, currentChatId, setCurrentChatId } = useHuStore();
  const [huHistory, setHuHistory] = useState<ChatHU[]>([]);
  const [selectedHU, setSelectedHU] = useState<string | null>(null);
  const [renameDialogOpen, setRenameDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [searchDialogOpen, setSearchDialogOpen] = useState(false);
  const [editingHU, setEditingHU] = useState<ChatHU | null>(null);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(false);
  const [renameLoading, setRenameLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const { startTour } = useAppTour();
  const { refreshTrigger } = useChatHistoryStore();

  // Cargar chats al montar el componente y cuando cambie refreshTrigger
  useEffect(() => {
    loadChats();
  }, [refreshTrigger]);

  // Sincronizar selectedHU con currentChatId del store
  useEffect(() => {
    if (currentChatId) {
      setSelectedHU(currentChatId);
    }
  }, [currentChatId]);

  const loadChats = async () => {
    setLoading(true);
    try {
      const chats = await ChatRepository.getAllChats();
      setHuHistory(chats);
    } catch (error) {
      console.error("Error loading chats:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRename = (hu: ChatHU) => {
    setEditingHU(hu);
    setNewName(hu.name);
    setRenameDialogOpen(true);
  };

  const handleConfirmRename = async () => {
    if (editingHU && newName.trim()) {
      setRenameLoading(true);
      try {
        await ChatRepository.updateChatName(editingHU.id, newName.trim());
        setHuHistory(huHistory.map(hu =>
          hu.id === editingHU.id ? { ...hu, name: newName.trim() } : hu
        ));
        setRenameDialogOpen(false);
        setEditingHU(null);
        setNewName("");
      } catch (error) {
        console.error("Error renaming chat:", error);
      } finally {
        setRenameLoading(false);
      }
    }
  };

  const handleDelete = (hu: ChatHU) => {
    setEditingHU(hu);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (editingHU) {
      setDeleteLoading(true);
      try {
        await ChatRepository.deleteChat(editingHU.id);
        const updatedHistory = huHistory.filter(hu => hu.id !== editingHU.id);
        setHuHistory(updatedHistory);
        
        if (selectedHU === editingHU.id) {
          setSelectedHU(null);
          setCurrentChatId(null);
          setCurrentChat(null);
          setHUState("Idle");
        }
        
        setDeleteDialogOpen(false);
        setEditingHU(null);
      } catch (error) {
        console.error("Error deleting chat:", error);
      } finally {
        setDeleteLoading(false);
      }
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (minutes < 60) return `Hace ${minutes}m`
    if (hours < 24) return `Hace ${hours}h`
    if (days === 1) return "Ayer"
    if (days < 7) return `Hace ${days}d`
    return date.toLocaleDateString()
  };

  const handleResetChat = () => {
    setHUState("Idle");
    setCurrentChat(null);
    setCurrentChatId(null);
    setSelectedHU(null);
  };

  const handleSelectChat = async (chat: ChatHU) => {
    setSelectedHU(chat.id);
    setCurrentChatId(chat.id);
    setCurrentChat(chat);
    setHUState("Success");
  };

  const handleSearchSelect = (chat: ChatHU) => {
    handleSelectChat(chat);
    setSearchDialogOpen(false);
  };

  return (
    <>
      <aside className="w-64 border-r bg-background flex flex-col h-full">
        <div className="border-b px-4 py-4">
          <div className="flex items-center gap-2">
            <HuInspectorLogo size={32} className="shrink-0" />
            <div className="flex flex-col">
              <Link to="/" className="flex flex-col gap-0">
                <h2 className="font-bold text-lg text-black dark:text-white">HuInspector</h2>
                <span className="text-xs text-muted-foreground">Avianca Evolutivos</span></Link>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto px-2 py-4">
          <div className="px-2 mb-4 flex flex-col gap-1">
            <Button
              data-tour="new-chat"
              onClick={handleResetChat}
              className="w-full justify-start gap-2 cursor-pointer"
              variant="default"
            >
              <AnimateIcon animateOnHover className="h-4 w-4">
                <Plus />
              </AnimateIcon>
              Nuevo Chat
            </Button>
            <Button
              data-tour="search-chats"
              onClick={() => setSearchDialogOpen(true)}
              className="w-full justify-start gap-2 cursor-pointer"
              variant="outline"
            >
              <AnimateIcon animateOnHover className="h-4 w-4">
                <Search />
              </AnimateIcon>
              Buscar chats
            </Button>
            <Button
              data-tour="first-steps"
              onClick={startTour}
              className="w-full justify-start gap-2 cursor-pointer"
              variant="outline"
            >
              <AnimateIcon animateOnHover className="h-4 w-4">
                <Route />
              </AnimateIcon>
              Primeros pasos
            </Button>
          </div>

          <div className="px-2 mb-2" data-tour="chat-history">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-2">
              <Clock className="h-3.5 w-3.5" />
              Historial de HUs
            </div>
            <div className="space-y-1">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Spinner />
                </div>
              ) : huHistory.length === 0 ? (
                <div className="px-2 py-8 text-center text-sm text-muted-foreground">
                  No hay HUs en el historial
                </div>
              ) : (
                huHistory.map((hu) => (
                  <div
                    key={hu.id}
                    className={cn(
                      "group flex items-center gap-2 rounded-lg px-2 py-2 hover:bg-accent transition-colors",
                      selectedHU === hu.id && "bg-accent"
                    )}
                  >
                    <button
                      onClick={() => handleSelectChat(hu)}
                      className="flex-1 text-left"
                    >
                      <div className="flex flex-col items-start gap-1 w-full">
                        <span className="font-medium text-sm line-clamp-1">
                          {hu.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatTimestamp(hu.timestamp)}
                        </span>
                      </div>
                    </button>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleRename(hu)}>
                          <Pencil className="h-4 w-4 mr-2" />
                          Cambiar nombre
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleDelete(hu)}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="border-t px-4 py-3">
          <p className="text-xs text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Avianca Evolutivos
          </p>
        </div>
      </aside>

      {/* Search Dialog */}
      <SearchChatsDialog 
        open={searchDialogOpen}
        onClose={setSearchDialogOpen}
        onSelectChat={handleSearchSelect}
      />

      {/* Rename Dialog */}
      <Dialog open={renameDialogOpen} onClose={setRenameDialogOpen}>
        <DialogPanel>
          <DialogHeader>
            <DialogTitle>Cambiar nombre de la HU</DialogTitle>
            <DialogDescription>
              Ingresa el nuevo nombre para esta historia de usuario.
            </DialogDescription>
          </DialogHeader>
          <Input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Nombre de la HU"
            disabled={renameLoading}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !renameLoading) {
                handleConfirmRename()
              }
            }}
          />
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setRenameDialogOpen(false)}
              disabled={renameLoading}
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleConfirmRename}
              disabled={renameLoading || !newName.trim()}
            >
              {renameLoading ? (
                <>
                  <Spinner className="h-4 w-4" />
                  Guardando...
                </>
              ) : (
                "Guardar"
              )}
            </Button>
          </DialogFooter>
        </DialogPanel>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={deleteDialogOpen} onClose={setDeleteDialogOpen}>
        <DialogPanel>
          <DialogHeader>
            <DialogTitle>¿Eliminar esta HU?</DialogTitle>
            <DialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente el chat y análisis de "{editingHU?.name}".
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setDeleteDialogOpen(false)}
              disabled={deleteLoading}
            >
              Cancelar
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleConfirmDelete}
              disabled={deleteLoading}
            >
              {deleteLoading ? (
                <>
                  <Spinner className="h-4 w-4" />
                  Eliminando...
                </>
              ) : (
                "Eliminar"
              )}
            </Button>
          </DialogFooter>
        </DialogPanel>
      </Dialog>
    </>
  )
}