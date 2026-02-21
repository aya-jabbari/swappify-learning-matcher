import { useEffect, useState, useRef } from 'react';
import API from '../api';
import styles from './ChatPanel.module.css';

export default function ChatPanel({ user }) {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState('');
  const [loadingConversations, setLoadingConversations] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    loadConversations();
    const interval = setInterval(loadConversations, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      loadMessages(selectedConversation.id);
      const interval = setInterval(() => {
        loadMessages(selectedConversation.id);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [selectedConversation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadConversations = async () => {
    setLoadingConversations(true);
    try {
      const res = await API.get('/conversations');
      setConversations(res.data || []);
    } catch (err) {
      console.error('loadConversations', err);
    } finally {
      setLoadingConversations(false);
    }
  };

  const loadMessages = async (conversationId) => {
    try {
      const res = await API.get(`/conversations/${conversationId}/messages`);
      setMessages(res.data || []);
    } catch (err) {
      console.error('loadMessages', err);
    }
  };

  const selectConversation = async (conv) => {
    setSelectedConversation(conv);
  };

  const sendMessage = async () => {
    if (!messageText.trim() || !selectedConversation) return;

    const body = messageText.trim();
    const tempMessage = {
      id: `tmp-${Date.now()}`,
      sender_id: user.id,
      body,
      sender: user,
      created_at: new Date().toISOString(),
      pending: true,
    };

    setMessages(prev => [...prev, tempMessage]);
    setMessageText('');

    try {
      await API.post(`/conversations/${selectedConversation.id}/messages`, { body });
      // reload messages to get server canonical data
      loadMessages(selectedConversation.id);
    } catch (err) {
      console.error('sendMessage', err);
      setMessages(prev => prev.filter(m => m.id !== tempMessage.id));
    }
  };

  if (!selectedConversation) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h3 className={styles.title}>Messages</h3>
        </div>

        <div className={styles.conversationsList}>
          {loadingConversations ? (
            <div className={styles.emptyText}>Chargement...</div>
          ) : conversations.length === 0 ? (
            <p className={styles.emptyText}>Pas de conversations pour le moment</p>
          ) : (
            conversations.map(conv => (
              <button
                key={conv.id}
                onClick={() => selectConversation(conv)}
                className={styles.conversationItem}
              >
                <div className={styles.conversationMeta}>
                  <div className={styles.avatarPlaceholder} aria-hidden />
                  <div>
                    <div className={styles.conversationName}>{conv.other_user.name}</div>
                    {conv.last_message && (
                      <div className={styles.lastMessage}>
                        {conv.last_message.body.substring(0, 60)}
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button onClick={() => setSelectedConversation(null)} className={styles.backBtn}>
          ← Retour
        </button>
        <div className={styles.chatTitleArea}>
          <div className={styles.avatarPlaceholder} aria-hidden />
          <div className={styles.chatTitle}>{selectedConversation.other_user.name}</div>
        </div>
      </div>

      <div className={styles.messagesContainer} role="log" aria-live="polite">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`${styles.message} ${msg.sender_id === user.id ? styles.messageSent : styles.messageReceived}`}
          >
            <div className={styles.messageBody}>{msg.body}</div>
            <div className={styles.messageMeta}>{new Date(msg.created_at).toLocaleTimeString()}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className={styles.inputArea}>
        <input
          aria-label="Votre message"
          type="text"
          value={messageText}
          onChange={e => setMessageText(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && sendMessage()}
          placeholder="Écrire un message..."
          className={styles.input}
        />
        <button onClick={sendMessage} className={styles.sendBtn}>
          Envoyer
        </button>
      </div>
    </div>
  );
}
