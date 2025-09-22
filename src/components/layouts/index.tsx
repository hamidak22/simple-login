'use client';
import { ReactNode } from 'react';

interface LayoutsProps {
  children: ReactNode;
}

function Layouts({ children }: LayoutsProps) {
  return <div>{children}</div>;
}

export default Layouts;
