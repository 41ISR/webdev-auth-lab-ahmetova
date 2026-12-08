import { create } from "zustand";
import { api } from "../api/api";

export const useItemStore = create((set) => ({
  items: [],
  getItems: async () => {
    try {
      const itemsData = await api.getItems();
      set({ items: itemsData }); 
    } catch (error) {
      console.error("Ошибка при загрузке:", error);
    }
  }
}));