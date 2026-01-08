import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogTitle
} from "@/components/animate-ui/components/headless/dialog"
import { HuInspectorLogo } from "@/components/icons/hu-inspector-logo"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { Clock, MoreVertical, Pencil, Trash2 } from "lucide-react"
import { useState } from "react"
import { AnimateIcon } from "../animate-ui/icons/icon"
import { Plus } from "../animate-ui/icons/plus"
import { Route } from "../animate-ui/icons/route"
import { Search } from "../animate-ui/icons/search"

interface HUItem {
  id: string
  name: string
  timestamp: Date
}

export function AppSidebar() {
  const [huHistory, setHuHistory] = useState<HUItem[]>([
    { id: "1", name: "HU-12345 - Login Feature", timestamp: new Date(2025, 11, 28, 10, 30) },
    { id: "2", name: "HU-12346 - Payment Gateway", timestamp: new Date(2025, 11, 27, 15, 45) },
    { id: "3", name: "HU-12347 - User Dashboard", timestamp: new Date(2025, 11, 26, 9, 20) },
  ])
  const [selectedHU, setSelectedHU] = useState<string | null>("1")
  const [renameDialogOpen, setRenameDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [editingHU, setEditingHU] = useState<HUItem | null>(null)
  const [newName, setNewName] = useState("")

  // const handleNewHU = () => {
  //   const newHU: HUItem = {
  //     id: Date.now().toString(),
  //     name: `HU-${Math.floor(Math.random() * 100000)} - Nueva Análisis`,
  //     timestamp: new Date()
  //   }
  //   setHuHistory([newHU, ...huHistory])
  //   setSelectedHU(newHU.id)
  // }

  const handleRename = (hu: HUItem) => {
    setEditingHU(hu)
    setNewName(hu.name)
    setRenameDialogOpen(true)
  }

  const handleConfirmRename = () => {
    if (editingHU && newName.trim()) {
      setHuHistory(huHistory.map(hu =>
        hu.id === editingHU.id ? { ...hu, name: newName.trim() } : hu
      ))
      setRenameDialogOpen(false)
      setEditingHU(null)
      setNewName("")
    }
  }

  const handleDelete = (hu: HUItem) => {
    setEditingHU(hu)
    setDeleteDialogOpen(true)
  }

  const handleConfirmDelete = () => {
    if (editingHU) {
      setHuHistory(huHistory.filter(hu => hu.id !== editingHU.id))
      if (selectedHU === editingHU.id) {
        setSelectedHU(huHistory[0]?.id || null)
      }
      setDeleteDialogOpen(false)
      setEditingHU(null)
    }
  }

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
  }

  return (
    <>
      <aside className="w-64 border-r bg-background flex flex-col h-full">
        <div className="border-b px-4 py-4">
          <div className="flex items-center gap-2">
            <HuInspectorLogo size={32} className="shrink-0" />
            <div className="flex flex-col">
              <h2 className="font-bold text-lg">HuInspector</h2>
              <span className="text-xs text-muted-foreground">Avianca Evolutivos</span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto px-2 py-4">
          <div className="px-2 mb-4 flex flex-col gap-1">
            <Button
              onClick={undefined}
              className="w-full justify-start gap-2 cursor-pointer"
              variant="default"
            >
              <AnimateIcon animateOnHover className="h-4 w-4">
                <Plus />
              </AnimateIcon>
              Nuevo Chat
            </Button>
            <Button
              onClick={undefined}
              className="w-full justify-start gap-2 cursor-pointer"
              variant="outline"
            >
              <AnimateIcon animateOnHover className="h-4 w-4">
                <Search />
              </AnimateIcon>
              Buscar chats
            </Button>
            <Button
              onClick={undefined}
              className="w-full justify-start gap-2 cursor-pointer"
              variant="outline"
            >
              <AnimateIcon animateOnHover className="h-4 w-4">
                <Route />
              </AnimateIcon>
              Primeros pasos
            </Button>
          </div>

          <div className="px-2 mb-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-2">
              <Clock className="h-3.5 w-3.5" />
              Historial de HUs
            </div>
            <div className="space-y-1">
              {huHistory.length === 0 ? (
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
                      onClick={() => setSelectedHU(hu.id)}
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
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleConfirmRename()
              }
            }}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setRenameDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleConfirmRename}>
              Guardar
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
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleConfirmDelete}>
              Eliminar
            </Button>
          </DialogFooter>
        </DialogPanel>
      </Dialog>
    </>
  )
}