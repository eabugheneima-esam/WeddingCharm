import React, { createContext, useState, ReactNode } from 'react';
import { VENDORS, INSPIRATIONS, POSTS, CHECKLIST_ITEMS } from '@/constants/data';

type Vendor = typeof VENDORS[0];
type Inspiration = typeof INSPIRATIONS[0];
type Post = typeof POSTS[0];
type ChecklistItem = typeof CHECKLIST_ITEMS[0];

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
  addPost: (post: Omit<Post, 'id' | 'likes' | 'comments' | 'liked'>) => void;
  setWeddingDate: (date: string) => void;
  setCoupleNames: (names: string) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [vendors, setVendors] = useState(VENDORS);
  const [inspirations, setInspirations] = useState(INSPIRATIONS);
  const [posts, setPosts] = useState(POSTS);
  const [checklistItems, setChecklistItems] = useState(CHECKLIST_ITEMS);
  const [weddingDate, setWeddingDate] = useState('June 14, 2026');
  const [coupleNames, setCoupleNames] = useState('Emma & James');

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
      addPost,
      setWeddingDate,
      setCoupleNames,
    }}>
      {children}
    </AppContext.Provider>
  );
}
