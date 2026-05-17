/**
 * Questions database — designed for maximum information gain.
 * Each question splits the character pool as evenly as possible.
 *
 * Character attributes use the question ID as key with values:
 *   1   = definitely yes
 *   0.5 = probably yes
 *   0   = neutral / unknown
 *  -0.5 = probably not
 *  -1   = definitely no
 */
export const questions = [
  // ── Identity ──────────────────────────────────
  { id: 'q01', text: 'Is your character a real person?' },
  { id: 'q02', text: 'Is your character male?' },
  { id: 'q03', text: 'Is your character alive today?' },
  { id: 'q04', text: 'Is your character from the United States?' },

  // ── Media / Origin ────────────────────────────
  { id: 'q05', text: 'Is your character from a movie?' },
  { id: 'q06', text: 'Is your character from an anime or manga?' },
  { id: 'q07', text: 'Is your character from a video game?' },
  { id: 'q08', text: 'Is your character from a TV show?' },
  { id: 'q09', text: 'Is your character from a book or novel?' },
  { id: 'q10', text: 'Is your character from a comic book?' },

  // ── Role / Powers ─────────────────────────────
  { id: 'q11', text: 'Is your character a superhero?' },
  { id: 'q12', text: 'Is your character a villain?' },
  { id: 'q13', text: 'Does your character have superpowers?' },
  { id: 'q14', text: 'Can your character fly?' },
  { id: 'q15', text: 'Is your character a leader or ruler?' },

  // ── Appearance ────────────────────────────────
  { id: 'q16', text: 'Is your character human?' },
  { id: 'q17', text: 'Does your character wear a mask or helmet?' },
  { id: 'q18', text: 'Does your character have a signature weapon?' },
  { id: 'q19', text: 'Is your character an animal or creature?' },
  { id: 'q20', text: 'Is your character a child or teenager?' },

  // ── Profession / Domain ───────────────────────
  { id: 'q21', text: 'Is your character a scientist or inventor?' },
  { id: 'q22', text: 'Is your character a warrior or fighter?' },
  { id: 'q23', text: 'Is your character associated with music?' },
  { id: 'q24', text: 'Is your character associated with sports?' },
  { id: 'q25', text: 'Is your character a wizard or uses magic?' },

  // ── Era / Setting ─────────────────────────────
  { id: 'q26', text: 'Is your character from a fantasy world?' },
  { id: 'q27', text: 'Is your character from the future or sci-fi?' },
  { id: 'q28', text: 'Did your character live before the 20th century?' },

  // ── Relationships / Traits ────────────────────
  { id: 'q29', text: 'Is your character known for being funny or comedic?' },
  { id: 'q30', text: 'Is your character associated with royalty or nobility?' },
  { id: 'q31', text: 'Is your character Japanese or from Japan?' },
  { id: 'q32', text: 'Is your character known for intelligence or genius?' },
  { id: 'q33', text: 'Does your character have a romantic partner as a key part of their story?' },
  { id: 'q34', text: 'Is your character from a Disney or Pixar production?' },
  { id: 'q35', text: 'Is your character associated with technology or computers?' },
];
