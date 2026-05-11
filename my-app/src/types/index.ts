export interface Client {
  id: string | number;
  fullName: string;
  email: string;
  password?: string;
  avatar: string;
  phone: string;
  company: string;
  companyDescription?: string;
  companyAdress?: string;
  age: number;
}

export interface UserResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
  phone: string;
  company: {
    name: string;
    title: string;
    department: string;
    address: {
      address: string;
      city: string;
      state: string;
    };
  };
  age: number;
}
