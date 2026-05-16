/**
 * API Client — communicates with the Express backend
 * All game logic is handled server-side via aki-api
 */

const API_BASE = '/api';

/**
 * Start a new Akinator game
 * @param {string} region - Language/region code (default: 'en')
 * @param {boolean} childMode - Filter explicit content (default: true)
 * @returns {{ sessionId, question, answers, step, progress }}
 */
export async function startGame(region = 'en', childMode = true) {
  const res = await fetch(`${API_BASE}/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ region, childMode }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to start game');
  }

  return res.json();
}

/**
 * Submit an answer to the current question
 * @param {string} sessionId
 * @param {number} answerId - 0=Yes, 1=No, 2=Don't know, 3=Probably, 4=Probably not
 * @returns {{ type: 'question'|'guess', question?, answers?, step?, progress?, guess? }}
 */
export async function submitAnswer(sessionId, answerId) {
  const res = await fetch(`${API_BASE}/answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId, answerId }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to process answer');
  }

  return res.json();
}

/**
 * Go back to the previous question
 * @param {string} sessionId
 * @returns {{ type: 'question', question, answers, step, progress }}
 */
export async function goBack(sessionId) {
  const res = await fetch(`${API_BASE}/back`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to go back');
  }

  return res.json();
}

/**
 * Reject the current guess and continue
 * @param {string} sessionId
 * @returns {{ type: 'guess'|'defeat', guess?, step?, progress? }}
 */
export async function continueGame(sessionId) {
  const res = await fetch(`${API_BASE}/continue`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to continue');
  }

  return res.json();
}

/**
 * End a session (cleanup)
 * @param {string} sessionId
 */
export async function endSession(sessionId) {
  if (!sessionId) return;
  try {
    await fetch(`${API_BASE}/session/${sessionId}`, { method: 'DELETE' });
  } catch {
    // Silent cleanup failure is fine
  }
}
