export interface Cat {
  _id: string;
  url: string; 
  name?: string;      
  age?: number;       
  description?: string;
}

export type SwipeDirection = 'left' | 'right';

export interface SwipeResult {
  cat: Cat;
  direction: SwipeDirection;
}