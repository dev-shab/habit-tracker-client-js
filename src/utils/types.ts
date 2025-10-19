export interface User {
  _id: string;
  name: string;
  email: string;
  password: string;
}

export interface Habit {
  _id: string;
  userId: string;
  name: string;
  color: string;
  order: number;
}

export interface Completion {
  _id: string;
  habitId: string;
  userId: string;
  date: string;
}
