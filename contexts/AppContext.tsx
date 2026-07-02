import React, { createContext, useState, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { VENDORS, INSPIRATIONS, POSTS, CHECKLIST_ITEMS } from '@/constants/data';

type Vendor = typeof VENDORS[0];
type Inspiration = typeof INSPIRATIONS[0];
type Post = typeof POSTS[0];

export interface ChecklistItem {
  id: string;
  title: string;
  done: boolean;
  dueDate: string;
  category: string;
}

interface AppContextType {
  vendors: Vendor[];
  inspirations: Inspiration[];
  posts: Post[];
  checklistItems: ChecklistItem[];
  savedVendors: string[];
  weddingDate: string;
  coupleNames: string;
  toggleSaveVendor: (id: string) => void;
  toggleLikeInspiration: (id: string) => void;
  toggleSaveInspiration: (id: string) => void;
  toggleLikePost: (id: string) => void;
  toggleChecklistItem: (id: string) => void;
  addChecklistItem: (item: { title: string; category: string; dueDate?: string }) => void;
  deleteChecklistItem: (id: string) => void;
  addPost: (post: Omit<Post, 'id' | 'likes' | 'comments' | 'liked'>) => void;
  setWeddingDate: (date: string) => void;
  setCoupleNames: (names: string) => void;
}

const STORAGE_KEY = '@wedding_checklist_v1';

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [vendors, setVendors] = useState(VENDORS);
  const [inspirations, setInspirations] = useState(INSPIRATIONS);
  const [posts, setPosts] = useState(POSTS);
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([]);
  const [checklistLoaded, setChecklistLoaded] = useState(false);
  const [weddingDate, setWeddingDate] = useState('June 14, 2026');
  const [coupleNames, setCoupleNames] = useState('Emma & James');

  // Load persisted checklist on mount
  useEffect(() => {
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setChecklistItems(JSON.parse(stored));
        } else {
          setChecklistItems(CHECKLIST_ITEMS);
        }
      } catch {
        setChecklistItems(CHECKLIST_ITEMS);
      } finally {
        setChecklistLoaded(true);
      }
    };
    load();
  }, []);

  // Persist checklist whenever it changes (after initial load)
  useEffect(() => {
    if (!checklistLoaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(checklistItems)).catch(() => {});
  }, [checklistItems, checklistLoaded]);

  const savedVendors = vendors.filter(v => v.saved).map(v => v.id);

  const toggleSaveVendor = (id: string) => {
    setVendors(prev => prev.map(v => v.id === id ? { ...v, saved: !v.saved } : v));
  };

  const toggleLikeInspiration = (id: string) => {
    setInspirations(prev => prev.map(ins =>
      ins.id === id ? { ...ins, liked: !ins.liked, likes: ins.liked ? ins.likes - 1 : ins.likes + 1 } : ins
    ));
  };

  const toggleSaveInspiration = (id: string) => {
    setInspirations(prev => prev.map(ins =>
      ins.id === id ? { ...ins, saved: !ins.saved, saves: ins.saved ? ins.saves - 1 : ins.saves + 1 } : ins
    ));
  };

  const toggleLikePost = (id: string) => {
    setPosts(prev => prev.map(p =>
      p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
    ));
  };

  const toggleChecklistItem = (id: string) => {
    setChecklistItems(prev => prev.map(item =>
      item.id === id ? { ...item, done: !item.done } : item
    ));
  };

  const addChecklistItem = ({ title, category, dueDate }: { title: string; category: string; dueDate?: string }) => {
    const newItem: ChecklistItem = {
      id: Date.now().toString(),
      title: title.trim(),
      done: false,
      dueDate: dueDate || 'Custom task',
      category,
    };
    setChecklistItems(prev => [newItem, ...prev]);
  };

  const deleteChecklistItem = (id: string) => {
    setChecklistItems(prev => prev.filter(item => item.id !== id));
  };

  const addPost = (post: Omit<Post, 'id' | 'likes' | 'comments' | 'liked'>) => {
    const newPost: Post = {
      ...post,
      id: Date.now().toString(),
      likes: 0,
      comments: 0,
      liked: false,
    };
    setPosts(prev => [newPost, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      vendors,
      inspirations,
      posts,
      checklistItems,
      savedVendors,
      weddingDate,
      coupleNames,
      toggleSaveVendor,
      toggleLikeInspiration,
      toggleSaveInspiration,
      toggleLikePost,
      toggleChecklistItem,
      addChecklistItem,
      deleteChecklistItem,
      addPost,
      setWeddingDate,
      setCoupleNames,
    }}>
      {children}
    </AppContext.Provider>
  );
}
