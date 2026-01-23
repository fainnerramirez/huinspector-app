import type { ChatHU } from "@/types/chat.types";
import { create } from "zustand";

type HUStatus = 'Idle' | 'Loading' | 'Success' | 'Error';

type State = {
    huState: HUStatus;
    currentChat: ChatHU | null;
    currentChatId: string | null;
}

type Actions = {
    setHUState: (state: HUStatus) => void;
    setCurrentChat: (chat: ChatHU | null) => void;
    setCurrentChatId: (id: string | null) => void;
}

type huInpectorStore = State & Actions;

const useHuStore = create<huInpectorStore>()((set) => ({
    huState: 'Idle',
    currentChat: null,
    currentChatId: null,
    setHUState: (state) => set({ huState: state }),
    setCurrentChat: (chat) => set({ currentChat: chat }),
    setCurrentChatId: (id) => set({ currentChatId: id }),
}));

export { useHuStore };

