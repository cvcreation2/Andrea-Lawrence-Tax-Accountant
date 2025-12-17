import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceCardProps {
  title: string;
  description: string;
  Icon: LucideIcon;
  highlight?: boolean;
}

export interface TestimonialProps {
  name: string;
  role: string;
  content: string;
}