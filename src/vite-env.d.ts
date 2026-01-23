/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_API_KEY_OPENAI: string
    readonly VITE_API_KEY_FIREBASE: string
    readonly VITE_AUTH_DOMAIN: string
    readonly VITE_PROJECT_ID: string
    readonly VITE_STORAGE_BUCKET: string
    readonly VITE_MESSAGING_SENDER_ID: string
    readonly VITE_APP_ID: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}