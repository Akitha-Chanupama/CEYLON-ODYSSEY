"use client";

import React, { useState } from "react";
import { useSyncedLocalStorage } from "@/lib/storage";
import { Lock, PencilLine, Save, Trash2 } from "lucide-react";

interface PrivateNotesState {
  arrivalFlight: string;
  departureFlight: string;
  hostContact: string;
  hotelNotes: string;
}

const PRIVATE_NOTES_KEY = "ceylon_odyssey_private_notes";
const EMPTY_NOTES: PrivateNotesState = {
  arrivalFlight: "",
  departureFlight: "",
  hostContact: "",
  hotelNotes: "",
};

/**
 * Allows travelers or their host to record private flights, hotels, and contact
 * details directly inside browser localStorage without storing personal data in git.
 */
export function PrivateTripNotes() {
  const [notes, setNotes, isLoaded] = useSyncedLocalStorage<PrivateNotesState>(
    PRIVATE_NOTES_KEY,
    EMPTY_NOTES
  );
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<PrivateNotesState>(EMPTY_NOTES);

  const hasSavedContent =
    isLoaded &&
    Boolean(
      notes.arrivalFlight.trim() ||
        notes.departureFlight.trim() ||
        notes.hostContact.trim() ||
        notes.hotelNotes.trim()
    );

  const startEditing = () => {
    setDraft(notes);
    setEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setNotes(draft);
    setEditing(false);
  };

  const handleClear = () => {
    setNotes(EMPTY_NOTES);
    setDraft(EMPTY_NOTES);
    setEditing(false);
  };

  return (
    <section className="bg-white rounded-card p-5 border border-line/90 shadow-card space-y-3.5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-forest">
            <Lock size={13} className="text-antique-gold-dark" />
            <span>Private Device Notes &amp; Host Info</span>
          </span>
          <p className="text-[11px] text-muted mt-0.5 leading-relaxed">
            Stored strictly on this device&apos;s browser—never uploaded or committed publicly.
          </p>
        </div>

        {!editing && (
          <button
            type="button"
            onClick={startEditing}
            className="tap-row inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-mist hover:bg-sage text-forest text-xs font-semibold border border-line shrink-0 transition-colors"
          >
            <PencilLine size={13} />
            <span>{hasSavedContent ? "Edit" : "Add Details"}</span>
          </button>
        )}
      </div>

      {editing ? (
        <form onSubmit={handleSave} className="space-y-3 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-ink">Arrival Flight &amp; Time</span>
              <input
                type="text"
                value={draft.arrivalFlight}
                onChange={(e) => setDraft({ ...draft, arrivalFlight: e.target.value })}
                placeholder="e.g. Dec 21 · UL 504 · 08:30"
                className="tap-row w-full px-3 py-2 rounded-xl bg-mist/40 border border-line text-xs text-ink focus:bg-white focus:border-forest"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-ink">Departure Flight</span>
              <input
                type="text"
                value={draft.departureFlight}
                onChange={(e) => setDraft({ ...draft, departureFlight: e.target.value })}
                placeholder="e.g. Dec 27 · 22:15"
                className="tap-row w-full px-3 py-2 rounded-xl bg-mist/40 border border-line text-xs text-ink focus:bg-white focus:border-forest"
              />
            </label>
          </div>

          <label className="block space-y-1 text-xs">
            <span className="font-semibold text-ink">Accompanying Host Phone / WhatsApp</span>
            <input
              type="text"
              value={draft.hostContact}
              onChange={(e) => setDraft({ ...draft, hostContact: e.target.value })}
              placeholder="Shared privately upon arrival"
              className="tap-row w-full px-3 py-2 rounded-xl bg-mist/40 border border-line text-xs text-ink focus:bg-white focus:border-forest"
            />
          </label>

          <label className="block space-y-1 text-xs">
            <span className="font-semibold text-ink">Confirmed Hotel Check-ins &amp; Notes</span>
            <textarea
              rows={2}
              value={draft.hotelNotes}
              onChange={(e) => setDraft({ ...draft, hotelNotes: e.target.value })}
              placeholder="Optional hotel names or pickup reminders..."
              className="w-full px-3 py-2 rounded-xl bg-mist/40 border border-line text-xs text-ink focus:bg-white focus:border-forest"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {hasSavedContent ? (
              <button
                type="button"
                onClick={handleClear}
                className="tap-row inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold text-error hover:bg-red-50 transition-colors"
              >
                <Trash2 size={13} />
                <span>Clear</span>
              </button>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="tap-row px-3 py-1.5 rounded-xl text-xs font-semibold text-muted hover:text-ink"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="tap-row inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest text-white text-xs font-semibold hover:bg-forest-light transition-colors"
              >
                <Save size={13} />
                <span>Save Locally</span>
              </button>
            </div>
          </div>
        </form>
      ) : hasSavedContent ? (
        <dl className="grid grid-cols-1 gap-2.5 text-xs bg-mist/45 rounded-2xl p-3.5 border border-line/80">
          {notes.arrivalFlight && (
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-muted font-semibold">
                Arrival Flight
              </dt>
              <dd className="text-ink font-semibold mt-0.5">{notes.arrivalFlight}</dd>
            </div>
          )}
          {notes.departureFlight && (
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-muted font-semibold">
                Departure Flight
              </dt>
              <dd className="text-ink font-semibold mt-0.5">{notes.departureFlight}</dd>
            </div>
          )}
          {notes.hostContact && (
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-muted font-semibold">
                Accompanying Host Contact
              </dt>
              <dd className="text-ink font-semibold mt-0.5">{notes.hostContact}</dd>
            </div>
          )}
          {notes.hotelNotes && (
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-muted font-semibold">
                Hotels &amp; Confirmations
              </dt>
              <dd className="text-ink/85 mt-0.5 whitespace-pre-line">{notes.hotelNotes}</dd>
            </div>
          )}
        </dl>
      ) : (
        <p className="text-xs text-muted bg-mist/40 rounded-xl p-3 border border-line/70">
          Host WhatsApp, confirmed hotel bookings, and flight numbers remain private until entered here for offline reference.
        </p>
      )}
    </section>
  );
}
