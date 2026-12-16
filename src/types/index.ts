// Shapes of the data the book-courier-server API sends and receives.
// Keep in step with the server's src/types/models.ts.
// Dates arrive as ISO strings in JSON.

export type Role = "user" | "librarian" | "admin";

export interface DbUser {
  _id: string;
  email: string;
  name?: string;
  image?: string;
  role: Role;
  createdAt: string;
  updatedAt?: string;
}

/** Body of POST /users */
export interface SaveUserPayload {
  name?: string | null;
  email: string | null;
  image?: string | null;
  photo?: string | null;
  role?: Role;
}

export type BookStatus = "published" | "unpublished";

export interface Rating {
  userEmail: string;
  rating: number;
  review: string;
  date: string;
}

/** Who listed the book, as the add-book form sends it */
export interface Seller {
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

export interface Book {
  _id: string;
  title: string;
  author: string;
  price: number;
  image: string;
  description?: string;
  status: BookStatus;
  /** Computed by the server from `status` */
  isPublished: boolean;
  addedBy: string;
  seller?: Seller;
  /** Not set by the current add-book form; categories come in a later phase */
  category?: string;
  ratings: Rating[];
  createdAt: string;
  updatedAt?: string;
}

/** Body of POST /books and PATCH /books/:id */
export interface BookPayload {
  title: string;
  author: string;
  description?: string;
  price: number;
  image: string;
  status?: BookStatus;
  seller?: Seller;
}

export type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";
export type PaymentStatus = "unpaid" | "paid" | "refunded";

export interface Order {
  _id: string;
  bookId: string;
  userEmail: string;
  userName?: string;
  phone?: string;
  address?: string;
  librarianEmail: string;
  bookTitle: string;
  bookImage?: string;
  price: number;
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  orderDate: string;
  transactionId?: string;
  paidAt?: string;
  refundId?: string;
  refundedAt?: string;
  updatedAt?: string;
}

export interface Payment {
  _id: string;
  orderId: string;
  transactionId: string;
  amount: number;
  currency: string;
  customerEmail: string;
  paymentMethod?: string;
  paymentStatus: "paid" | "refunded";
  createdAt: string;
}

/** Error body the API sends: { message } */
export interface ApiErrorBody {
  message?: string;
}
