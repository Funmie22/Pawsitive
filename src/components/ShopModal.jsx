import { usePetStore } from '../hooks/usePetStore';

export default function ShopModal({ onClose }) {
  const { coins, shopItems, buyItem } = usePetStore();

  return (
    <div className="shop-overlay" onClick={onClose} role="presentation">
      <div className="shop-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
        <div className="shop-header">
          <div>
            <p className="eyebrow">Pet market</p>
            <h3>Shop & treats</h3>
          </div>
          <button type="button" className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="shop-balance">
          <span>Wallet</span>
          <strong>🪙 {coins}</strong>
        </div>

        <div className="shop-list">
          {shopItems.map((item) => (
            <div key={item.id} className="shop-item">
              <div className="shop-item-main">
                <span className="shop-emoji">{item.emoji}</span>
                <div>
                  <h4>{item.name}</h4>
                  <p>{item.type === 'food' ? 'Restore hunger & joy' : 'Boost happiness'}</p>
                </div>
              </div>

              <button
                type="button"
                className="primary-button small"
                onClick={() => buyItem(item.id)}
                disabled={coins < item.price}
              >
                Buy {item.price}🪙
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
