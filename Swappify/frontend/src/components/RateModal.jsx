import { useState } from "react";
import API from "../api";
import "../styles/RateModal.css";

export default function RateModal({ swapRequestId, ratedUserId, onClose, onSuccess }) {
  const [score, setScore] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await API.post("/rate", {
        swap_request_id: swapRequestId,
        rated_user_id: ratedUserId,
        score: parseInt(score),
        comment: comment || null,
      });

      if (onSuccess) onSuccess(response.data);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'envoi de l'évaluation");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Évaluer cet utilisateur</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Évaluation</label>
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  className={`star ${score >= star ? 'active' : ''}`}
                  onClick={() => setScore(star)}
                >
                  ★
                </button>
              ))}
            </div>
            <p className="rating-text">{score} sur 5 étoiles</p>
          </div>

          <div className="form-group">
            <label htmlFor="comment">Commentaire (optionnel)</label>
            <textarea
              id="comment"
              value={comment}
              onChange={e => setComment(e.target.value)}
              placeholder="Partagez votre expérience avec cet utilisateur..."
              maxLength={500}
            />
            <small>{comment.length}/500</small>
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Envoi..." : "Soumettre l'évaluation"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
