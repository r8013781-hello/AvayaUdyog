"use client";

import { useState } from "react";
import { AlertTriangle, MessageSquareReply, Pencil, Send } from "lucide-react";
import { api } from "../../lib/crm/api";
import { useToast } from "../../lib/crm/notifications";
import { draftReply, needsReply, personalReplyReason } from "../../lib/crm/reviewReplies";

const MAX_LENGTH = 1000;

/** The public reply to one Google review: shows it, or offers a draft to post. */
export default function ReviewReply({ review, connected, onReplied }) {
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const [open, setOpen] = useState(() => needsReply(review));
  const [text, setText] = useState(() => draftReply(review));
  const [posting, setPosting] = useState(false);
  const replied = Boolean(review.replyText);

  const post = async (event) => {
    event.preventDefault();
    setPosting(true);
    try {
      const updated = await api.replyToReview(review.id, { text: text.trim(), replace: replied });
      setEditing(false);
      onReplied(updated);
      toast.success({
        title: "Reply posted on Google",
        message: `Your reply to ${review.authorName} is now public.`,
      });
    } catch (err) {
      toast.error({ title: "Reply not posted", message: err.message });
    } finally {
      setPosting(false);
    }
  };

  if (replied && !editing) {
    return (
      <div className="mt-4 rounded-xl bg-sage-50 p-3.5">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-1.5 text-xs font-bold text-sage-800">
            <MessageSquareReply size={13} aria-hidden="true" /> Your reply
            {review.repliedAt && (
              <span className="font-normal text-ink-muted">
                {new Date(review.repliedAt).toLocaleDateString("en-IN")}
              </span>
            )}
          </p>
          <button
            type="button"
            onClick={() => {
              setText(review.replyText);
              setEditing(true);
            }}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-sage-700 transition hover:bg-sage-100"
          >
            <Pencil size={12} aria-hidden="true" /> Edit
          </button>
        </div>
        <p className="mt-1.5 whitespace-pre-line text-sm leading-6 text-ink-soft">{review.replyText}</p>
      </div>
    );
  }

  if (!replied && !open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-4 inline-flex items-center gap-1.5 self-start text-xs font-bold text-sage-700 underline-offset-4 transition hover:underline"
      >
        <MessageSquareReply size={13} aria-hidden="true" /> Write a reply
      </button>
    );
  }

  const reason = replied ? null : personalReplyReason(review);
  return (
    <form onSubmit={post} className="mt-4 rounded-xl bg-sage-50 p-3.5">
      <label className="text-xs font-bold text-sage-800" htmlFor={`reply-${review.id}`}>
        {replied ? "Edit your reply" : "Reply on Google"}
      </label>
      {reason && (
        <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-5 text-gold-deep">
          <AlertTriangle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
          {reason}
        </p>
      )}
      <textarea
        id={`reply-${review.id}`}
        rows={4}
        maxLength={MAX_LENGTH}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Write your reply"
        className="mt-2 w-full rounded-xl border border-line-strong bg-white p-3 text-sm leading-6 outline-none focus:border-sage-500"
      />
      <div className="mt-2 flex items-center justify-between gap-3">
        <span className="text-xs text-ink-muted">
          {connected ? "Public on Google" : "Google not connected"}
        </span>
        <span className="flex shrink-0 gap-1.5">
          {replied && (
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-lg px-3 py-2 text-xs font-bold text-ink-muted transition hover:text-ink"
            >
              Cancel
            </button>
          )}
          <button
            disabled={posting || !connected || !text.trim() || text.trim() === review.replyText}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sage-800 px-3 py-2 text-xs font-bold text-white transition hover:bg-sage-900 disabled:opacity-50"
          >
            <Send size={13} aria-hidden="true" /> {posting ? "Posting…" : "Post reply"}
          </button>
        </span>
      </div>
    </form>
  );
}
