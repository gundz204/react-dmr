import { create } from "zustand";

interface Class {
  _id: string;
  title: string;
  description: string;
  price: number;
  image: string;
}

interface ClassStore {
  classes: Class[];
  classDetail: Class | null; // <-- untuk menyimpan detail class
  loading: boolean;
  error: string | null;
  fetchClasses: () => Promise<void>;
  fetchClassDetail: (_id: string) => Promise<void>; // <-- fungsi baru
}

const BASE_URL = 'http://localhost:5000/api';

export const useClassStore = create<ClassStore>((set) => ({
  classes: [],
  classDetail: null,
  loading: false,
  error: null,

  fetchClasses: async () => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(`${BASE_URL}/class`);
      if (!res.ok) throw new Error("Gagal mengambil data class");
      const data = await res.json();
      set({ classes: data, loading: false });
    } catch (err: any) {
      set({ error: err.message || "Terjadi kesalahan", loading: false });
    }
  },

  fetchClassDetail: async (_id: string) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(`${BASE_URL}/class/${_id}`);
      if (!res.ok) throw new Error("Gagal mengambil detail class");
      const data = await res.json();
      set({ classDetail: data, loading: false });
    } catch (err: any) {
      set({ error: err.message || "Terjadi kesalahan", loading: false });
    }
  },
}));
