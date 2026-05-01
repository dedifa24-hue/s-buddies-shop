import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  options?: string;
}

interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  totalItems: number;
  totalPrice: number;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const { currentUser, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();

  // Load cart data
  useEffect(() => {
    if (authLoading) return;

    if (!isAuthenticated || !currentUser) {
      // Not logged in: load from local storage
      const localCart = localStorage.getItem('sb_cart');
      if (localCart) {
        try {
          setItems(JSON.parse(localCart));
        } catch (e) {
          console.error("Failed to parse local cart");
        }
      }
      setIsLoading(false);
      return;
    }

    // Logged in: Load from Firestore and handle merge
    setIsLoading(true);
    const cartRef = doc(db, 'carts', currentUser.id);

    // First time login after having local items: Merge logic
    const mergeCarts = async () => {
      try {
        const localCartStr = localStorage.getItem('sb_cart');
        const localItems: CartItem[] = localCartStr ? JSON.parse(localCartStr) : [];
        
        const docSnap = await getDoc(cartRef);
        let firestoreItems: CartItem[] = docSnap.exists() ? docSnap.data().items || [] : [];

        if (localItems.length > 0) {
          // Merge items
          const mergedItems = [...firestoreItems];
          localItems.forEach(localItem => {
            const existingIndex = mergedItems.findIndex(i => i.productId === localItem.productId && i.options === localItem.options);
            if (existingIndex >= 0) {
              mergedItems[existingIndex].quantity += localItem.quantity;
            } else {
              mergedItems.push(localItem);
            }
          });

          // Update Firestore
          await setDoc(cartRef, {
            items: mergedItems,
            updatedAt: new Date().toISOString()
          }, { merge: true });

          // Clear local storage after successful merge
          localStorage.removeItem('sb_cart');
          toast('이전에 담은 상품을 장바구니로 가져왔습니다.', 'success');
        } else if (!docSnap.exists()) {
          // Initialize empty cart if none exists
          await setDoc(cartRef, { items: [], updatedAt: new Date().toISOString() });
        }
      } catch (err) {
        console.error("Merge error:", err);
      }
    };

    mergeCarts().then(() => {
      // Set up real-time listener
      const unsubscribe = onSnapshot(cartRef, (doc) => {
        if (doc.exists()) {
          setItems(doc.data().items || []);
        }
        setIsLoading(false);
      }, (error) => {
        console.error("Cart sync error", error);
        toast('장바구니 동기화 중 오류가 발생했습니다.', 'error');
        setIsLoading(false);
      });

      return () => unsubscribe();
    });

  }, [currentUser, isAuthenticated, authLoading, toast]);

  // Save to LocalStorage helper (used when not logged in)
  const saveToLocal = (newItems: CartItem[]) => {
    setItems(newItems);
    localStorage.setItem('sb_cart', JSON.stringify(newItems));
  };

  // Sync to Firestore helper (used when logged in)
  const syncToFirestore = async (newItems: CartItem[]) => {
    setItems(newItems); // Optimistic UI update
    if (!currentUser) return;
    
    try {
      const cartRef = doc(db, 'carts', currentUser.id);
      await setDoc(cartRef, {
        items: newItems,
        updatedAt: new Date().toISOString()
      }, { merge: true });
    } catch (error) {
      console.error("Error saving cart", error);
      toast('서버 업데이트에 실패했습니다. 다시 시도해주세요.', 'error');
    }
  };

  const saveItems = (newItems: CartItem[]) => {
    if (isAuthenticated) {
      syncToFirestore(newItems);
    } else {
      saveToLocal(newItems);
    }
  };

  const addToCart = (item: CartItem) => {
    const newItems = [...items];
    const existingIndex = newItems.findIndex(i => i.productId === item.productId && i.options === item.options);
    
    if (existingIndex >= 0) {
      newItems[existingIndex].quantity += item.quantity;
    } else {
      newItems.push(item);
    }
    
    saveItems(newItems);
    setIsCartOpen(true);
    toast('장바구니에 상품이 담겼습니다.', 'success');
  };

  const removeFromCart = (productId: string) => {
    const newItems = items.filter(i => i.productId !== productId);
    saveItems(newItems);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) return;
    const newItems = items.map(i => i.productId === productId ? { ...i, quantity } : i);
    saveItems(newItems);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{
      items,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      totalItems,
      totalPrice,
      isLoading
    }}>
      {children}
    </CartContext.Provider>
  );
}
