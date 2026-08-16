// // import { useState } from 'react';
// // import PetDisplay from './components/PetDisplay';
// // import TaskManager from './components/TaskManager';
// // import ShopModal from './components/ShopModal';
// // import useMotionSensor from './hooks/useMotionSensor';
// // import { usePetStore } from './hooks/usePetStore';
// // import './App.css';

// // export default function App() {
// //   const [shopOpen, setShopOpen] = useState(false);
// //   const pet = usePetStore((state) => state.pet);
// //   const { isSupported, isActive, requestPermission, error } = useMotionSensor();

// //   return (
// //     <div className="app-shell">
// //       <header className="topbar">
// //         <div>
// //           <p className="eyebrow">Daily rhythm</p>
// //           <h1>Pawsitive</h1>
// //         </div>

// //         <div className="topbar-actions">
// //           <button
// //             type="button"
// //             className="secondary-button"
// //             onClick={requestPermission}
// //             disabled={!isSupported}
// //             title={error || undefined}
// //           >
// //             {isSupported ? (isActive ? 'Motion active' : 'Enable motion') : 'Motion unavailable'}
// //           </button>
// //           <button type="button" className="primary-button" onClick={() => setShopOpen(true)}>
// //             🛒 Open shop
// //           </button>
// //         </div>
// //       </header>

// //       <main className="dashboard">
// //         <div className="stats-strip">
// //           <div className="stat-tile">
// //             <span>Pet energy</span>
// //             <strong>{pet.energy}%</strong>
// //           </div>
// //           <div className="stat-tile">
// //             <span>Hydration</span>
// //             <strong>{pet.hunger}%</strong>
// //           </div>
// //           <div className="stat-tile">
// //             <span>Joy level</span>
// //             <strong>{pet.happiness}%</strong>
// //           </div>
// //         </div>

// //         <PetDisplay />
// //         <TaskManager />
// //       </main>

// //       {shopOpen && <ShopModal onClose={() => setShopOpen(false)} />}
// //     </div>
// //   );
// // }
// import { useState } from 'react';

// import PetDisplay from './components/PetDisplay';
// import ShopModal from './components/ShopModal';
// import TaskManager from './components/TaskManager';
// import useMotionSensor from './hooks/useMotionSensor';
// import { usePetStore } from './hooks/usePetStore';

// import './App.css';

// export default function App() {
//   const [isShopOpen, setIsShopOpen] = useState(false);

//   const pet = usePetStore((state) => state.pet);

//   const {
//     isSupported: motionSupported,
//     isActive: motionActive,
//     requestPermission,
//     error: motionError,
//   } = useMotionSensor();

//   const handleShopOpen = () => setIsShopOpen(true);
//   const handleShopClose = () => setIsShopOpen(false);

//   return (
//     <div className="app-shell">
//       <header className="topbar">
//         <div className="brand">
//           <p className="eyebrow">Daily rhythm</p>
//           <h1>Pawsitive</h1>
//         </div>

//         <div className="topbar-actions">
//           <button
//             type="button"
//             className="secondary-button"
//             onClick={requestPermission}
//             disabled={!motionSupported}
//             title={motionError || undefined}
//             aria-label={
//               motionSupported
//                 ? motionActive
//                   ? 'Motion sensor is active'
//                   : 'Enable motion sensor'
//                 : 'Motion sensor is unavailable'
//             }
//           >
//             {motionSupported
//               ? motionActive
//                 ? 'Motion active'
//                 : 'Enable motion'
//               : 'Motion unavailable'}
//           </button>

//           <button
//             type="button"
//             className="primary-button"
//             onClick={handleShopOpen}
//             aria-label="Open Barnaby's shop"
//           >
//             🛒 Open shop
//           </button>
//         </div>
//       </header>

//       <main className="dashboard">
//         <section className="stats-strip" aria-label="Pet wellness statistics">
//           <StatTile label="Pet energy" value={pet.energy} />
//           <StatTile label="Hydration" value={pet.hunger} />
//           <StatTile label="Joy level" value={pet.happiness} />
//         </section>

//         <PetDisplay />
//         <TaskManager />
//       </main>

//       {isShopOpen && <ShopModal onClose={handleShopClose} />}
//     </div>
//   );
// }

// function StatTile({ label, value }) {
//   return (
//     <div className="stat-tile">
//       <span>{label}</span>
//       <strong>{value}%</strong>
//     </div>
//   );
// }

import { useState } from 'react';

import PetDisplay from './components/PetDisplay';
import ShopModal from './components/ShopModal';
import TaskManager from './components/TaskManager';
import useMotionSensor from './hooks/useMotionSensor';
import { usePetStore } from './hooks/usePetStore';

import './App.css';

export default function App() {
  const [isShopOpen, setIsShopOpen] = useState(false);

  const pet = usePetStore((state) => state.pet);

  const {
    isSupported: motionSupported,
    isActive: motionActive,
    requestPermission,
    error: motionError,
  } = useMotionSensor();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="eyebrow">Daily rhythm</span>
          <h1>Pawsitive</h1>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={requestPermission}
            disabled={!motionSupported}
            title={motionError || undefined}
          >
            {motionSupported
              ? motionActive
                ? 'Motion active'
                : 'Enable motion'
              : 'Motion unavailable'}
          </button>

          <button
            type="button"
            className="primary-button"
            onClick={() => setIsShopOpen(true)}
          >
            🛒 Open shop
          </button>
        </div>
      </header>

      <main className="dashboard">
        <section
          className="stats-strip"
          aria-label="Barnaby wellness statistics"
        >
          <StatTile label="Pet energy" value={pet.energy} />
          <StatTile label="Hydration" value={pet.hunger} />
          <StatTile label="Joy level" value={pet.happiness} />
        </section>

        <section className="companion-section">
          <PetDisplay />
        </section>

        <section className="tasks-section">
          <TaskManager />
        </section>
      </main>

      {isShopOpen && (
        <ShopModal onClose={() => setIsShopOpen(false)} />
      )}
    </div>
  );
}

function StatTile({ label, value }) {
  return (
    <article className="stat-tile">
      <span>{label}</span>
      <strong>{Math.round(value)}%</strong>
    </article>
  );
}