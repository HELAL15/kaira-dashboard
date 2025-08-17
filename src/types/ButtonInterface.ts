import { ReactNode } from "react";

interface ButtonProps {
  title?: string;
  cx?:string;
  icon?:ReactNode;
  href?:string;
  onClick?:()=>void;
  outline?:boolean;
  type?:"submit" | "reset" | "button" | undefined;
  disabled?:boolean;
  variant?:'primary' | 'secondary'| 'outline' | 'danger' | 'warning' | 'success' | 'info' | 'light' | 'dark';
}

export default ButtonProps;
