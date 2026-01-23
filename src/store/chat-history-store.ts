import { create } from "zustand";

type ChatHistoryStore = {
    refreshTrigger: number;
    triggerRefresh: () => void;
};

export const useChatHistoryStore = create<ChatHistoryStore>((set) => ({
    refreshTrigger: 0,
    triggerRefresh: () => set((state) => ({ refreshTrigger: state.refreshTrigger + 1 })),
}));
