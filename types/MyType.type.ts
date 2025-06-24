export type ProductEntity = {
  name: string;
  description: string;
  price: number;
  in_stock: number;
  imageUrl: string;
  id?: string;
};

export type OrderEntity = {
  userId: number;
  id: number;
  total: number;
  status: boolean;
  orderedItems: Array<OrderItems>;
};

export type OrderItems = {
  orderId: number;
  id: number;
  productId: number;
  quantity: number;
};

export type User = {
  email: string;
  name: string;
  id?: number;
  orders?: Array<OrderEntity>;
  isEnabled?: boolean;
  access_token: string;
  refresh_token: string;
};

export type Products = {
  list: Array<ProductEntity>;

  page: number;
  limit: number;
  orderBy: any;

  previous: number;
  total: number;
  next: number;
  size: number;
  sort: any;
};

export interface AppStore {
  product?: Products;
  user: User | null | any;
  activeNav: string;
  error: any;
  setUser: (payload: any) => void;
  getProducts: (payload: any) => void;
  setError: (payload: any) => void;
  setProducts: (payload: Products | any) => void;
}
