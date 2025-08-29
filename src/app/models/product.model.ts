export interface IProduct {
    id: number;
    title: string;
    description: string;
    price: number;
    thumbnail: string;
    images?: string[];
}
export interface IProductResponse {
    products: IProduct[];
    total: number;
    skip: number;
    limit: number;
}