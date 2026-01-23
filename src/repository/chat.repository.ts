import { db } from "@/firebase/configuration";
import type { ChatHU } from "@/types/chat.types";
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    orderBy,
    query,
    updateDoc,
    type Timestamp
} from "firebase/firestore";

const CHATS_COLLECTION = "huInspectorChats";

interface FirebaseChat {
    id: string;
    name: string;
    huContent: string;
    analysisData: string;
    timestamp: Timestamp;
    userId?: string;
}

export class ChatRepository {
    static async saveChat(chat: Omit<ChatHU, "id">): Promise<string> {
        try {
            const chatData = {
                name: chat.name,
                huContent: chat.huContent,
                analysisData: JSON.stringify(chat.analysisData),
                timestamp: chat.timestamp,
                userId: chat.userId || "anonymous",
            };

            const docRef = await addDoc(collection(db, CHATS_COLLECTION), chatData);
            return docRef.id;
        } catch (error) {
            console.error("Error saving chat:", error);
            throw new Error("No se pudo guardar el chat");
        }
    }

    /**
     * Obtener todos los chats ordenados por fecha
     */
    static async getAllChats(): Promise<ChatHU[]> {
        try {
            const q = query(
                collection(db, CHATS_COLLECTION),
                orderBy("timestamp", "desc")
            );

            const querySnapshot = await getDocs(q);
            const chats: ChatHU[] = [];

            querySnapshot.forEach((doc) => {
                const data = doc.data() as Omit<FirebaseChat, "id">;
                chats.push({
                    id: doc.id,
                    name: data.name,
                    huContent: data.huContent,
                    analysisData: JSON.parse(data.analysisData),
                    timestamp: (data.timestamp as any).toDate(),
                    userId: data.userId,
                });
            });

            return chats;
        } catch (error) {
            console.error("Error getting chats:", error);
            throw new Error("No se pudieron cargar los chats");
        }
    }

    /**
     * Obtener un chat por ID
     */
    static async getChatById(chatId: string): Promise<ChatHU | null> {
        try {
            const docRef = doc(db, CHATS_COLLECTION, chatId);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const data = docSnap.data() as Omit<FirebaseChat, "id">;
                return {
                    id: docSnap.id,
                    name: data.name,
                    huContent: data.huContent,
                    analysisData: JSON.parse(data.analysisData),
                    timestamp: (data.timestamp as any).toDate(),
                    userId: data.userId,
                };
            }

            return null;
        } catch (error) {
            console.error("Error getting chat by id:", error);
            throw new Error("No se pudo cargar el chat");
        }
    }

    /**
     * Actualizar el nombre de un chat
     */
    static async updateChatName(chatId: string, newName: string): Promise<void> {
        try {
            const docRef = doc(db, CHATS_COLLECTION, chatId);
            await updateDoc(docRef, {
                name: newName,
            });
        } catch (error) {
            console.error("Error updating chat name:", error);
            throw new Error("No se pudo actualizar el nombre del chat");
        }
    }

    /**
     * Eliminar un chat
     */
    static async deleteChat(chatId: string): Promise<void> {
        try {
            const docRef = doc(db, CHATS_COLLECTION, chatId);
            await deleteDoc(docRef);
        } catch (error) {
            console.error("Error deleting chat:", error);
            throw new Error("No se pudo eliminar el chat");
        }
    }

    /**
     * Buscar chats por nombre o contenido
     */
    static async searchChats(searchTerm: string): Promise<ChatHU[]> {

        try {

            const allChats = await this.getAllChats();
            const searchLower = searchTerm.toLowerCase();
            return allChats.filter(
                (chat) =>
                    chat.name.toLowerCase().includes(searchLower) ||
                    chat.huContent.toLowerCase().includes(searchLower)
            );
        } catch (error) {
            console.error("Error searching chats:", error);
            throw new Error("No se pudo realizar la búsqueda");
        }
    }
}
