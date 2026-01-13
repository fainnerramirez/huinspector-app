import { create } from "zustand"

type HUStatus = 'Idle' | 'Loading' | 'Success' | 'Error'

type State = {
    huState: HUStatus
}

type Actions = {
    setHUState: (state: HUStatus) => void;
}

type huInpectorStore = State & Actions;

const useHuStore = create<huInpectorStore>()((set) => ({
    huState: 'Idle',
    setHUState: (state) => set({ huState: state })
}))

export { useHuStore }

