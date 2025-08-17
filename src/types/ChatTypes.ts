export interface Message {
  id?: string;
  _id?:string;
  message: string;
  sender: {
    id: number;
    name: string;
    image_url?: string;
  };
  message_type: string;
  file?: {
    file_type: string;
    file_mimes_type: string;
    file_url: string;
    name: string;
    file_size?: string;
  };
  time: {
    formatted: string;
  };
}