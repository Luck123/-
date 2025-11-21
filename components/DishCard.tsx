import React from 'react';
import { Dish, Category } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { Trash2, ChefHat } from 'lucide-react';

interface DishCardProps {
  dish: Dish;
  onDelete?: (id: string) => void;
  onGetRecipe?: (name: string) => void;
}

export const DishCard: React.FC<DishCardProps> = ({ dish, onDelete, onGetRecipe }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between transition-transform active:scale-[0.98]">
      <div className="flex items-center gap-4">
        <div className="text-4xl bg-gray-50 w-16 h-16 flex items-center justify-center rounded-full">
          {dish.emoji}
        </div>
        <div>
          <h3 className="font-bold text-gray-800 text-lg">{dish.name}</h3>
          <div className="flex gap-2 mt-1">
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${CATEGORY_COLORS[dish.category]}`}>
              {dish.category}
            </span>
            {dish.tags.map((tag, idx) => (
              <span key={idx} className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-500">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex gap-2">
         {onGetRecipe && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onGetRecipe(dish.name);
              }}
              className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-full transition-colors"
              title="查看食谱"
            >
              <ChefHat size={18} />
            </button>
         )}
         {onDelete && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onDelete(dish.id);
              }}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
            >
              <Trash2 size={18} />
            </button>
         )}
      </div>
    </div>
  );
};