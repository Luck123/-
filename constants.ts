import { Category, Dish } from './types';

export const INITIAL_DISHES: Dish[] = [
  // Breakfast
  { id: 'b1', name: '豆浆油条', emoji: '🥛', category: Category.BREAKFAST, tags: ['传统', '热食'] },
  { id: 'b2', name: '皮蛋瘦肉粥', emoji: '🥣', category: Category.BREAKFAST, tags: ['暖胃', '清淡'] },
  { id: 'b3', name: '煎饼果子', emoji: '🌯', category: Category.BREAKFAST, tags: ['街头', '顶饱'] },
  { id: 'b4', name: '美式咖啡+贝果', emoji: '☕️', category: Category.BREAKFAST, tags: ['西式', '提神'] },
  { id: 'b5', name: '小笼包', emoji: '🥟', category: Category.BREAKFAST, tags: ['点心', '美味'] },
  
  // Lunch
  { id: 'l1', name: '宫保鸡丁盖饭', emoji: '🍛', category: Category.LUNCH, tags: ['川菜', '下饭'] },
  { id: 'l2', name: '番茄炒蛋', emoji: '🍅', category: Category.LUNCH, tags: ['家常', '经典'] },
  { id: 'l3', name: '麻辣烫', emoji: '🥘', category: Category.LUNCH, tags: ['重口', '丰富'] },
  { id: 'l4', name: '红烧牛肉面', emoji: '🍜', category: Category.LUNCH, tags: ['面食', '热汤'] },
  { id: 'l5', name: '扬州炒饭', emoji: '🍚', category: Category.LUNCH, tags: ['清淡', '饱腹'] },
  { id: 'l6', name: '麦当劳/肯德基', emoji: '🍔', category: Category.LUNCH, tags: ['快餐', '快乐'] },

  // Dinner
  { id: 'd1', name: '火锅', emoji: '🍲', category: Category.DINNER, tags: ['聚餐', '热闹'] },
  { id: 'd2', name: '轻食沙拉', emoji: '🥗', category: Category.DINNER, tags: ['健康', '减肥'] },
  { id: 'd3', name: '烤鱼', emoji: '🐟', category: Category.DINNER, tags: ['重口', '鲜美'] },
  { id: 'd4', name: '红烧肉', emoji: '🍖', category: Category.DINNER, tags: ['硬菜', '满足'] },
  { id: 'd5', name: '日式拉面', emoji: '🍜', category: Category.DINNER, tags: ['日式', '温暖'] },
  
  // Snack
  { id: 's1', name: '炸鸡', emoji: '🍗', category: Category.SNACK, tags: ['罪恶', '夜宵'] },
  { id: 's2', name: '烧烤', emoji: '🍢', category: Category.SNACK, tags: ['聚会', '啤酒'] },
  { id: 's3', name: '水果拼盘', emoji: '🍎', category: Category.SNACK, tags: ['健康', '清爽'] },
];

export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.BREAKFAST]: 'bg-orange-100 text-orange-600',
  [Category.LUNCH]: 'bg-blue-100 text-blue-600',
  [Category.DINNER]: 'bg-purple-100 text-purple-600',
  [Category.SNACK]: 'bg-pink-100 text-pink-600',
  [Category.DRINK]: 'bg-teal-100 text-teal-600',
};