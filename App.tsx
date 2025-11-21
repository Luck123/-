import React, { useState, useEffect, useRef } from 'react';
import { INITIAL_DISHES, CATEGORY_COLORS } from './constants';
import { Dish, Category, ViewState } from './types';
import { getAiRecommendation, getDishRecipe } from './services/geminiService';
import { DishCard } from './components/DishCard';
import { RecipeModal } from './components/RecipeModal';
import { 
  Utensils, 
  BookOpen, 
  Sparkles, 
  Plus, 
  X, 
  Shuffle,
  Search,
  Smile,
  Send,
  Settings,
  ChefHat
} from 'lucide-react';

export default function App() {
  // --- State ---
  const [dishes, setDishes] = useState<Dish[]>(() => {
    const saved = localStorage.getItem('chisha_dishes');
    return saved ? JSON.parse(saved) : INITIAL_DISHES;
  });
  
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  
  // Randomizer State
  const [randomDish, setRandomDish] = useState<Dish | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  
  // AI State
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Recipe Modal State
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);
  const [recipeData, setRecipeData] = useState<any>(null);
  const [isRecipeLoading, setIsRecipeLoading] = useState(false);
  const [selectedRecipeDishName, setSelectedRecipeDishName] = useState('');

  // Add Dish State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newDishName, setNewDishName] = useState('');
  const [newDishCategory, setNewDishCategory] = useState<Category>(Category.LUNCH);
  
  // Search State
  const [searchTerm, setSearchTerm] = useState('');

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem('chisha_dishes', JSON.stringify(dishes));
  }, [dishes]);

  // --- Handlers ---

  const handleRoll = () => {
    if (isRolling) return;
    setIsRolling(true);
    setRandomDish(null);

    let count = 0;
    const maxCount = 15; // Number of flips
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * dishes.length);
      setRandomDish(dishes[randomIndex]);
      count++;
      
      if (count >= maxCount) {
        clearInterval(interval);
        setIsRolling(false);
      }
    }, 100);
  };

  const handleAddDish = () => {
    if (!newDishName.trim()) return;
    const newDish: Dish = {
      id: Date.now().toString(),
      name: newDishName,
      emoji: '😋', // Default emoji
      category: newDishCategory,
      tags: ['自定义'],
      isCustom: true,
    };
    setDishes([newDish, ...dishes]);
    setNewDishName('');
    setIsAddModalOpen(false);
  };

  const handleDeleteDish = (id: string) => {
    setDishes(dishes.filter(d => d.id !== id));
  };

  const handleAiConsult = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    setAiResponse(null);
    const response = await getAiRecommendation(aiPrompt);
    setAiResponse(response);
    setIsAiLoading(false);
  };

  const handleGetRecipe = async (name: string) => {
      setSelectedRecipeDishName(name);
      setIsRecipeModalOpen(true);
      setRecipeData(null);
      setIsRecipeLoading(true);
      
      const data = await getDishRecipe(name);
      setRecipeData(data);
      setIsRecipeLoading(false);
  };

  // --- Render Helpers ---

  const renderHome = () => (
    <div className="flex flex-col items-center justify-center h-[80vh] px-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">今天吃啥？</h1>
        <p className="text-gray-500">不知道吃什么？让命运来决定！</p>
      </div>

      <div className="w-full max-w-sm aspect-square bg-white rounded-[2.5rem] shadow-xl flex items-center justify-center p-8 mb-8 relative overflow-hidden border border-gray-100">
         {/* Decorative background blobs */}
         <div className="absolute top-0 left-0 w-32 h-32 bg-orange-100 rounded-full blur-3xl -translate-x-10 -translate-y-10 opacity-50"></div>
         <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl translate-x-10 translate-y-10 opacity-50"></div>

        {randomDish ? (
          <div className={`text-center ${isRolling ? 'animate-pulse' : 'animate-bounce-short'}`}>
            <div className="text-8xl mb-4 transform transition-transform hover:scale-110 duration-300 cursor-default">
                {randomDish.emoji}
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2 break-words leading-tight">
              {randomDish.name}
            </h2>
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${CATEGORY_COLORS[randomDish.category]}`}>
              {randomDish.category}
            </span>
            
            {!isRolling && (
                <div className="mt-6 flex justify-center gap-3">
                     <button 
                        onClick={() => handleGetRecipe(randomDish.name)}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors"
                     >
                         <BookOpen size={16}/> 做法
                     </button>
                </div>
            )}
          </div>
        ) : (
          <div className="text-center text-gray-300">
            <Smile size={80} className="mx-auto mb-4 opacity-20" />
            <p>点击下方按钮开始</p>
          </div>
        )}
      </div>

      <button
        onClick={handleRoll}
        disabled={isRolling}
        className="w-full max-w-sm bg-gray-900 text-white text-lg font-semibold py-4 rounded-2xl shadow-lg active:scale-95 transition-all disabled:opacity-70 disabled:scale-100 flex items-center justify-center gap-2"
      >
        <Shuffle size={24} />
        {isRolling ? '正在思考...' : '帮我选一个'}
      </button>
    </div>
  );

  const renderMenu = () => {
    const filteredDishes = dishes.filter(d => 
        d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.category.includes(searchTerm)
    );

    return (
      <div className="pb-24 px-4 pt-14">
         <div className="sticky top-0 bg-[#f2f2f7]/90 backdrop-blur-md z-10 py-2 -mx-4 px-4 mb-4">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-3xl font-bold text-gray-800">菜单库</h1>
                <button 
                    onClick={() => setIsAddModalOpen(true)}
                    className="bg-blue-500 text-white p-2 rounded-full shadow-lg hover:bg-blue-600 transition-colors active:scale-90"
                >
                    <Plus size={24} />
                </button>
            </div>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                    type="text"
                    placeholder="搜索菜名或分类..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-white h-10 pl-10 pr-4 rounded-xl shadow-sm border-none focus:ring-2 focus:ring-blue-500 outline-none text-gray-700 placeholder-gray-400"
                />
            </div>
        </div>

        <div className="space-y-3">
          {filteredDishes.length > 0 ? (
              filteredDishes.map(dish => (
                <DishCard 
                    key={dish.id} 
                    dish={dish} 
                    onDelete={handleDeleteDish} 
                    onGetRecipe={handleGetRecipe}
                />
              ))
          ) : (
              <div className="text-center text-gray-400 py-10">
                  <p>没有找到相关菜品</p>
              </div>
          )}
        </div>
      </div>
    );
  };

  const renderAiChef = () => (
    <div className="pb-24 px-6 pt-14 flex flex-col h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            <Sparkles className="text-purple-500" fill="currentColor" />
            AI 灵感大厨
        </h1>
        <p className="text-gray-500">告诉我你的口味、心情或剩余食材。</p>
      </div>

      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-gray-100 p-6 overflow-y-auto mb-6 relative">
        {!aiResponse && !isAiLoading && (
            <div className="h-full flex flex-col items-center justify-center text-gray-300 space-y-4">
                <ChefHat size={64} strokeWidth={1} />
                <p className="text-sm">例如：“我有点感冒，想吃点清淡的”</p>
                <p className="text-sm">或者：“冰箱里只有鸡蛋和番茄”</p>
            </div>
        )}

        {isAiLoading && (
            <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            </div>
        )}

        {aiResponse && (
            <div className="prose prose-lg text-gray-800 leading-relaxed animate-[fadeIn_0.5s_ease-out]">
                {aiResponse}
            </div>
        )}
      </div>

      <div className="flex gap-2 bg-white p-2 rounded-2xl shadow-lg border border-gray-100 mb-6">
        <input 
            type="text"
            className="flex-1 bg-transparent px-4 outline-none text-gray-700"
            placeholder="向大厨提问..."
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAiConsult()}
        />
        <button 
            onClick={handleAiConsult}
            disabled={isAiLoading || !aiPrompt.trim()}
            className="bg-purple-600 text-white p-3 rounded-xl disabled:bg-gray-300 transition-colors"
        >
            <Send size={20} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f2f2f7] text-gray-900 font-sans overflow-hidden">
      {/* Main Content Area */}
      <main className="h-full overflow-y-auto no-scrollbar">
        {currentView === 'HOME' && renderHome()}
        {currentView === 'MENU' && renderMenu()}
        {currentView === 'AI_CHEF' && renderAiChef()}
      </main>

      {/* Bottom Navigation (iOS Style) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-gray-200 pb-safe pt-2 px-6 flex justify-around items-center z-40 h-20 shadow-[0_-1px_10px_rgba(0,0,0,0.02)]">
        <button 
            onClick={() => setCurrentView('HOME')}
            className={`flex flex-col items-center gap-1 transition-all ${currentView === 'HOME' ? 'text-blue-500 scale-105' : 'text-gray-400'}`}
        >
            <Utensils size={24} />
            <span className="text-[10px] font-medium">决定</span>
        </button>
        <button 
            onClick={() => setCurrentView('MENU')}
            className={`flex flex-col items-center gap-1 transition-all ${currentView === 'MENU' ? 'text-blue-500 scale-105' : 'text-gray-400'}`}
        >
            <BookOpen size={24} />
            <span className="text-[10px] font-medium">菜单</span>
        </button>
        <button 
            onClick={() => setCurrentView('AI_CHEF')}
            className={`flex flex-col items-center gap-1 transition-all ${currentView === 'AI_CHEF' ? 'text-purple-500 scale-105' : 'text-gray-400'}`}
        >
            <Sparkles size={24} />
            <span className="text-[10px] font-medium">AI灵感</span>
        </button>
      </nav>

      {/* Add Dish Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center sm:p-4">
          <div className="bg-white w-full sm:w-96 sm:rounded-3xl rounded-t-3xl p-6 shadow-2xl animate-[slideUp_0.3s_ease-out]">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">添加新菜品</h2>
                <button onClick={() => setIsAddModalOpen(false)} className="bg-gray-100 p-1 rounded-full text-gray-500"><X size={20}/></button>
            </div>
            
            <div className="space-y-4 mb-6">
                <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">菜名</label>
                    <input 
                        type="text" 
                        value={newDishName}
                        onChange={(e) => setNewDishName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 outline-none focus:border-blue-500 transition-colors"
                        placeholder="例如：红烧狮子头"
                        autoFocus
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">分类</label>
                    <div className="grid grid-cols-3 gap-2">
                        {Object.values(Category).map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setNewDishCategory(cat)}
                                className={`text-xs py-2 px-1 rounded-lg border ${newDishCategory === cat ? 'bg-blue-50 border-blue-500 text-blue-600' : 'border-gray-200 text-gray-600'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <button 
                onClick={handleAddDish}
                className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl active:scale-95 transition-transform shadow-lg shadow-blue-200"
            >
                确认添加
            </button>
          </div>
        </div>
      )}

      {/* Recipe Modal */}
      <RecipeModal 
        isOpen={isRecipeModalOpen}
        onClose={() => setIsRecipeModalOpen(false)}
        dishName={selectedRecipeDishName}
        recipe={recipeData}
        isLoading={isRecipeLoading}
      />

    </div>
  );
}