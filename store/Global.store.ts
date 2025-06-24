import { create } from "zustand";

interface State {
  shoppingList: [];
  addItem: (payload: any) => void;
}

export const useGlobalStore = create<State>((set) => ({
  shoppingList: [],
  addItem: (payload: any) =>
    set((state: any) => {
      return {
        ...state,
        shoppingList: [
          ...state.shoppingList.filter((pred: any) => pred.id !== payload.id),
          payload,
        ],
      };
    }),
}));
