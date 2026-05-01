import { useState } from 'react';

export default function GameChat({ messages, t }) {
  const [draft, setDraft] = useState('');

  return (
    <aside className="gc-wrap">
      <div className="gc-title">{t('gcTitle')}</div>
      <div className="gc-list">
        {messages.map((msg) => (
          <div key={msg.id} className="gc-item">
            <strong>{msg.author}:</strong> {msg.text}
          </div>
        ))}
      </div>
      <div className="gc-form">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={t('gcPlaceholder')}
        />
        <button type="button" disabled>{t('gcSend')}</button>
      </div>
    </aside>
  );
}
