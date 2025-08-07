import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Combo Whopper Jr.',
      description: '1 Burger Bò nướng (cỡ nhỏ) + Fries (M) + 1 Đồ uống',
      price: 79000,
      image: 'https://burgerking.vn/media/catalog/product/cache/1/small_image/316x/9df78eab33525d08d6e5fb8d27136e95/c/o/combo-whopper-jr.jpg'
    },
    {
      id: 2,
      name: 'Combo Cheese Burger',
      description: 'Burger bò nướng phô mai + Fries (M) + 1 Đồ uống',
      price: 69000,
      image: 'https://burgerking.vn/media/catalog/product/cache/1/small_image/316x/9df78eab33525d08d6e5fb8d27136e95/c/o/combo-burger-cheeseburger_hero.jpg'
    },
    {
      id: 3,
      name: 'SINGLE BBQ BACON CHEESE BURGER',
      description: 'Burger bò phô mai thịt heo xông khói ',
      price: 69000,
      image: 'https://burgerking.vn/media/catalog/product/cache/1/small_image/316x/9df78eab33525d08d6e5fb8d27136e95/1/1/11-burger-b_-th_t-heo-x_ng-kh_i_1.jpg'
    },
    {
      id: 4,
      name: 'COMBO SINGLE BBQ BACON CHEESE BURGER',
      description: 'Burger bò nướng phô mai thịt xông khói + Fries (M) + Đồ uống',
      price: 89000,
      image: 'https://burgerking.vn/media/catalog/product/cache/1/small_image/316x/9df78eab33525d08d6e5fb8d27136e95/c/o/combo-burger-baconking_-1-mieng-bo.jpg  '
    },
    {
      id: 5,
      name: 'COMBO SINGLE BBQ BACON CHEESE BURGER',
      description: 'Burger bò nướng phô mai thịt xông khói + Fries (M) + Đồ uống',
      price: 89000,
      image: 'https://burgerking.vn/media/catalog/product/cache/1/small_image/316x/9df78eab33525d08d6e5fb8d27136e95/c/o/combo-burger-baconking_-1-mieng-bo.jpg  '
    },
    {
      id: 6,
      name: 'COMBO SINGLE BBQ BACON CHEESE BURGER',
      description: 'Burger bò nướng phô mai thịt xông khói + Fries (M) + Đồ uống',
      price: 89000,
      image: 'https://burgerking.vn/media/catalog/product/cache/1/small_image/316x/9df78eab33525d08d6e5fb8d27136e95/c/o/combo-burger-baconking_-1-mieng-bo.jpg  '
    },

    {
      id: 7,
      name: 'EXTREME CHEESE BURGER JR',
      description: 'Burger Bò Tắm Phô Mai (cỡ vừa)',
      price: 69000,
      image: 'https://burgerking.vn/media/catalog/product/cache/1/small_image/316x/9df78eab33525d08d6e5fb8d27136e95/1/1/11-burger-b_-th_t-heo-x_ng-kh_i_1.jpg'
    },
    {
      id: 8,
      name: 'CHEESE BURGER',
      description: 'Burger Bò Nướng Phô Mai',
      price: 49000,
      image: 'https://burgerking.vn/media/catalog/product/cache/1/small_image/316x/9df78eab33525d08d6e5fb8d27136e95/1/7/17-whopper-b_-t_m-ph_-mai-c_-l_n_1_1.jpg'
    },

  ];

  getAll(): Product[] {
    return this.products;
  }

  getById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}
