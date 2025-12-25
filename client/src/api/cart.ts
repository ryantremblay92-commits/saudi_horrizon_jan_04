// Description: Cart management functions
// Endpoint: N/A (Local storage based)
// Request: N/A
// Response: N/A

export interface CartItem {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  sku: string;
  type: 'product' | 'machinery';
}

export const getCart = (): CartItem[] => {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
};

export const addToCart = (item: CartItem): void => {
  const cart = getCart();
  const existingItem = cart.find((i) => i._id === item._id);

  if (existingItem) {
    existingItem.quantity += item.quantity;
  } else {
    cart.push(item);
  }

  localStorage.setItem('cart', JSON.stringify(cart));
};

export const removeFromCart = (itemId: string): void => {
  const cart = getCart();
  const filtered = cart.filter((i) => i._id !== itemId);
  localStorage.setItem('cart', JSON.stringify(filtered));
};

export const updateCartItem = (itemId: string, quantity: number): void => {
  const cart = getCart();
  const item = cart.find((i) => i._id === itemId);

  if (item) {
    item.quantity = quantity;
    if (item.quantity <= 0) {
      removeFromCart(itemId);
    } else {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }
};

export const clearCart = (): void => {
  localStorage.removeItem('cart');
};