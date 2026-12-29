import { useEffect } from 'react';
import { infoPages } from '../data/brandInfo';

export default function InfoModal({ pageKey, onClose }) {
  useEffect(() => {
    if (!pageKey) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pageKey, onClose]);

  if (!pageKey || !infoPages[pageKey]) return null;
  const info = infoPages[pageKey];

  return (
    <div
      className="info-modal-overlay open"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={info.title}
    >
      <div className="info-modal">
        <div className="info-modal__header">
          <div>
            <p className="product-modal__category">{info.eyebrow}</p>
            <h2 className="product-modal__name">{info.title}</h2>
          </div>
          <button
            type="button"
            className="product-modal__close"
            onClick={onClose}
            aria-label="Close modal"
            id="info-modal-close-btn"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="info-modal__intro">{info.intro}</p>

        {info.table && (
          <div className="info-table-wrap">
            <table className="info-table">
              <thead>
                <tr>
                  {info.table.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {info.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, idx) => (
                      <td key={idx}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {info.items && (
          <div className="info-list">
            {info.items.map((item) => (
              <div key={item.heading} className="info-list__item">
                <h3 className="info-list__heading">{item.heading}</h3>
                <p className="info-list__body">{item.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
