import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const initialTasks = [
  { id: 'water-habit', title: 'Drink 2L of water', coinsReward: 15, foodReward: 'apple', completed: false },
  { id: 'workout-habit', title: '30-minute workout', coinsReward: 30, foodReward: 'cake', completed: false },
];

const defaultPet = {
  name: 'Barnaby',
  hunger: 82,
  happiness: 74,
  energy: 68,
  level: 1,
  xp: 0,
};

export const usePetStore = create(
  persist(
    (set, get) => ({
      pet: defaultPet,
      coins: 50,
      inventory: {
        apple: 2,
        cake: 1,
        toy: 1,
      },
      shopItems: [
        { id: 'apple', name: 'Apple', emoji: '🍎', price: 8, type: 'food', bonus: { hunger: 20, happiness: 5 } },
        { id: 'cake', name: 'Cake', emoji: '🍰', price: 18, type: 'food', bonus: { hunger: 35, happiness: 8 } },
        { id: 'toy', name: 'Toy', emoji: '🧸', price: 22, type: 'toy', bonus: { happiness: 25 } },
      ],
      tasks: initialTasks,

      addTask: (title, coinsReward = 10, foodReward = 'apple') => {
        const newTask = {
          id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
          title,
          coinsReward,
          foodReward,
          completed: false,
        };

        set((state) => ({
          tasks: [...state.tasks, newTask],
        }));
      },

      resetTasks: () => {
        set((state) => ({
          tasks: state.tasks.map((task) => ({ ...task, completed: false })),
        }));
      },

      completeTask: (taskId) => {
        const { tasks, inventory, pet } = get();
        const task = tasks.find((item) => item.id === taskId);

        if (!task || task.completed) {
          return;
        }

        const nextXp = pet.xp + 20;
        const nextLevel = pet.level + Math.floor(nextXp / 100);
        const leftoverXp = nextXp % 100;

        set({
          tasks: tasks.map((item) =>
            item.id === taskId ? { ...item, completed: true } : item,
          ),
          coins: get().coins + task.coinsReward,
          inventory: {
            ...inventory,
            [task.foodReward]: (inventory[task.foodReward] || 0) + 1,
          },
          pet: {
            ...pet,
            xp: leftoverXp,
            level: nextLevel,
            happiness: clamp(pet.happiness + 12, 0, 100),
            energy: clamp(pet.energy + 8, 0, 100),
          },
        });
      },

      feedPet: (foodType) => {
        const { inventory, pet } = get();
        const itemCount = inventory[foodType] || 0;

        if (!itemCount) {
          return;
        }

        const hungerBoost = foodType === 'cake' ? 35 : 20;

        set({
          inventory: {
            ...inventory,
            [foodType]: itemCount - 1,
          },
          pet: {
            ...pet,
            hunger: clamp(pet.hunger + hungerBoost, 0, 100),
            happiness: clamp(pet.happiness + 6, 0, 100),
            energy: clamp(pet.energy + 5, 0, 100),
          },
        });
      },

      buyItem: (itemId) => {
        const { coins, inventory, shopItems } = get();
        const item = shopItems.find((entry) => entry.id === itemId);

        if (!item || coins < item.price) {
          return;
        }

        set({
          coins: coins - item.price,
          inventory: {
            ...inventory,
            [item.id]: (inventory[item.id] || 0) + 1,
          },
        });
      },

      useToy: () => {
        const { inventory, pet } = get();

        if (!inventory.toy || inventory.toy <= 0) {
          return;
        }

        set({
          inventory: {
            ...inventory,
            toy: inventory.toy - 1,
          },
          pet: {
            ...pet,
            happiness: clamp(pet.happiness + 25, 0, 100),
            energy: clamp(pet.energy - 6, 0, 100),
          },
        });
      },

      gainEnergyFromMotion: (units = 1) => {
        const { pet } = get();
        set({
          pet: {
            ...pet,
            energy: clamp(pet.energy + units, 0, 100),
            happiness: clamp(pet.happiness + Math.max(1, Math.round(units / 3)), 0, 100),
          },
        });
      },

      decayVitals: () => {
        const { pet } = get();

        set({
          pet: {
            ...pet,
            hunger: clamp(pet.hunger - 2, 0, 100),
            happiness: clamp(pet.happiness - 1, 0, 100),
            energy: clamp(pet.energy - 1, 0, 100),
          },
        });
      },
    }),
    {
      name: 'virtual-pet-habit-store',
      partialize: (state) => ({
        pet: state.pet,
        coins: state.coins,
        inventory: state.inventory,
        tasks: state.tasks,
      }),
    },
  ),
);
