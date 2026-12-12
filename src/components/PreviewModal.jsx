
import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Copy,
  Send,
  CheckCircle2,
  CalendarClock
} from 'lucide-react';

export default function PreviewModal({ data, onClose }) {

  // Prevent null data error
  const business = data?.business || 'Your Business';
  const topic = data?.topic || 'Your new post';
  const selected = data?.selected || [];

  const [caption, setCaption] = useState(
    `✨ ${topic}!

At ${business}, we're passionate about helping you move forward. Discover something better with us.

What do you think? Tell us in the comments!

#${business.replace(/[^a-z0-9]/gi, '')} #Growth #Innovation`
  );

  const [confirmed, setConfirmed] = useState(false);

  // If no data is available, don't show modal
  if (!data) return null;

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) =>
        e.target === e.currentTarget && onClose()
      }
    >
      <div className="preview-modal">

        {/* Modal Header */}
        <div className="modal-head">
          <div>
            <span className="ai-pill">
              <Sparkles size={12} />
              AI DRAFT PREVIEW
            </span>

            <h2>Review your post</h2>

            <p>
              Make any edits before you approve publishing.
            </p>
          </div>

          <button className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Selected Platforms */}
        <div className="preview-platforms">
          {selected.length > 0 ? (
            selected.map((platform) => (
              <span key={platform}>{platform}</span>
            ))
          ) : (
            <span>No platforms selected</span>
          )}
        </div>

        {/* Caption Editor */}
        <label className="field-label">
          Caption
        </label>

        <textarea
          className="caption-edit"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          rows="8"
          placeholder="Write your post..."
        />

        {/* Action Buttons */}
        <div className="preview-foot">

          <button
            className="secondary-btn"
            onClick={() =>
              navigator.clipboard?.writeText(caption)
            }
          >
            <Copy size={15} />
            Copy caption
          </button>

          <div>
            <button
              className="secondary-btn"
              onClick={() => setConfirmed(false)}
            >
              <CalendarClock size={15} />
              Schedule later
            </button>

            <button
              className="primary-btn"
              onClick={() => setConfirmed(true)}
            >
              <Send size={15} />
              Approve & publish
            </button>
          </div>

        </div>

        {/* Confirmation Message */}
        {confirmed && (
          <div className="publish-warning">
            <CheckCircle2 size={17} />

            Approval captured in demo mode.
            Connect platform OAuth and backend publishing
            endpoints to upload posts for real.
          </div>
        )}

      </div>
    </div>
  );
}
