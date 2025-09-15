export type Notification = {
  id: number;
  message: string;
  time: string;
  type: 'alert' | 'info' | 'success';
};
