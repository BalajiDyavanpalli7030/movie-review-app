export interface Movie {
  id: string;
  name: string;
  imageUrl?: string;
}

export interface RankedMovie extends Movie {
  rank: number;
}