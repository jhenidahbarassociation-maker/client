export type TSales = {
  id: number;
  client_name: string;
  advocate: number;
  addr: string;
  phone_no: string;
  items: {
    id: number;
    product: {
      id: number;
      title: string;
      amount: string;
      created_at: string;
      updated_at: string;
    };
    qty: number;
    unit_price: string;
    subtotal: string;
  }[];
  total_amount: string;
};
