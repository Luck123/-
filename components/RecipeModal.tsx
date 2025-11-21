import React from 'react';
import { X, Flame, ChefHat, List } from 'lucide-react';

interface RecipeData {
    ingredients: string[];
    instructions: string[];
    caloriesEstimate?: string;
}

interface RecipeModalProps {
    isOpen: boolean;
    onClose: () => void;
    dishName: string;
    recipe: RecipeData | null;
    isLoading: boolean;
}

export const RecipeModal: React.FC<RecipeModalProps> = ({ isOpen, onClose, dishName, recipe, isLoading }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
            <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl z-10 overflow-hidden max-h-[80vh] flex flex-col relative animate-[scaleIn_0.2s_ease-out]">
                
                {/* Header */}
                <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <ChefHat className="text-orange-500" size={24} />
                        {dishName} 做法
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X size={20} className="text-gray-500" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-10 space-y-4">
                            <div className="w-10 h-10 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
                            <p className="text-gray-500 text-sm">AI大厨正在翻阅食谱...</p>
                        </div>
                    ) : recipe ? (
                        <div className="space-y-6">
                            {recipe.caloriesEstimate && (
                                <div className="bg-orange-50 text-orange-700 px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 inline-flex">
                                    <Flame size={16} />
                                    {recipe.caloriesEstimate}
                                </div>
                            )}

                            <div>
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <List size={16} /> 需要食材
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {recipe.ingredients.map((item, idx) => (
                                        <span key={idx} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">制作步骤</h3>
                                <div className="space-y-4">
                                    {recipe.instructions.map((step, idx) => (
                                        <div key={idx} className="flex gap-3">
                                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold mt-0.5">
                                                {idx + 1}
                                            </span>
                                            <p className="text-gray-700 text-sm leading-relaxed">{step}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-8 text-gray-400">
                            无法获取食谱，请稍后再试。
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};