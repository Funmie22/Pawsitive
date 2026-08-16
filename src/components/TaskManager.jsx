import { useEffect, useState } from 'react';
import { usePetStore } from '../hooks/usePetStore';

const foodEmojiMap = {
  apple: '🍎',
  cake: '🍰',
};

export default function TaskManager() {
  const { tasks, coins, completeTask, addTask, resetTasks } = usePetStore();
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      resetTasks();
    }, 30000);

    return () => clearInterval(timer);
  }, [resetTasks]);

  const handleCreateTask = (event) => {
    event.preventDefault();

    if (!newTitle.trim()) {
      return;
    }

    addTask(newTitle, 15, 'apple');
    setNewTitle('');
  };

  return (
    <section className="panel tasks-panel">
      <div className="panel-header">
        <h3>Daily Quests & Habits</h3>
        <span className="coin-pill">🪙 {coins} Coins</span>
      </div>

      <form onSubmit={handleCreateTask} className="task-form">
        <input
          type="text"
          value={newTitle}
          onChange={(event) => setNewTitle(event.target.value)}
          placeholder="Add a new daily task..."
          aria-label="New task title"
        />
        <button type="submit" className="primary-button">
          Add
        </button>
      </form>

      <div className="task-list">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`task-item ${task.completed ? 'done' : ''}`}
          >
            <span className={task.completed ? 'task-title done-text' : 'task-title'}>
              {task.title}
            </span>

            <div className="task-actions">
              <span className="reward-label">
                +{task.coinsReward}🪙 +1{foodEmojiMap[task.foodReward] || '🍎'}
              </span>
              <button
                type="button"
                onClick={() => completeTask(task.id)}
                disabled={task.completed}
                className="complete-button"
              >
                {task.completed ? 'Done ✓' : 'Complete'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
