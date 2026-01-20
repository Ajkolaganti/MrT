
// Added React import to define React namespace for React.ReactNode
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  details: string[];
  target: string;
  image: string;
  beforeImage?: string;
  afterImage?: string;
  icon: React.ReactNode;
}

export interface Testimonial {
  name: string;
  location: string;
  text: string;
  stars: number;
}
