
export interface DraftProduct {
  name: string;
  price: number;
  availability: boolean;
}

export interface Product extends DraftProduct {
  id: number;
}


