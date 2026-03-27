export interface Customer {
  id: string;
  name: string;
  email: string;
  status: string;
  created_at: string;
}

export interface CustomerFormData {
  name: string;
  email: string;
  status: string;
}