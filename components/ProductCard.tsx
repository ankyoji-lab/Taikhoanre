
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
          <i className={`fas ${product.icon} text-xl`}></i>
        </div>
        <div>
          <h3 className="font-bold text-gray-800">{product.name}</h3>
          <span className="text-xs text-gray-400 uppercase tracking-wider">{product.category}</span>
        </div>
      </div>
      
      <p className="text-gray-600 text-sm mb-4 flex-grow">
        {product.description}
      </p>

      <div className="space-y-2 mb-6 text-sm text-gray-500">
        {product.features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <i className="fas fa-check text-green-500 text-xs"></i>
            <span>{feature}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-auto">
        <div className="text-lg font-bold text-blue-600">
          {product.price.toLocaleString('vi-VN')}đ
          <span className="text-xs font-normal text-gray-400 ml-1">/ {product.duration}</span>
        </div>
        <button 
          onClick={() => onSelect(product)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Mua ngay
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
