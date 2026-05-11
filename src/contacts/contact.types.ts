export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateContactInput {
  name: string;
  email: string;
  phone: string;
  userId: string;
}

export interface UpdateContactInput {
  name?: string;
  email?: string;
  phone?: string;
}
