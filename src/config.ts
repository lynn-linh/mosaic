/**
 * How follow-up questions appear.
 *   inline (default): on the same page as the question they follow, branching below it.
 *   separate: each follow-up on its own card after the question (add ?followups=separate).
 */
export const FOLLOWUPS_INLINE =
  typeof location === 'undefined' || new URLSearchParams(location.search).get('followups') !== 'separate'
