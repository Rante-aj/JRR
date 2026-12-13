'use strict'

/**
 * Playing: Pairs (in the Pairs game).
 */

/* ------------------------------------------------------------------ pairs */

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']

function parseCards (parts) {
  const r = parts.indexOf('round')
  if (r !== -1 && Number(parts[r + 3]) === 16) {
    const ids = parts.slice(r + 4, r + 20)
    if (ids.length === 16 && ids.every(x => /^\d+$/.test(x))) return ids.map(Number)
  }
  for (let i = 0; i + 16 < parts.length; i++) {
    if (parts[i] !== '16') continue
    const ids = parts.slice(i + 1, i + 17)
    if (ids.every(x => /^\d+$/.test(x) && +x >= 1 && +x <= 16) && new Set(ids).size === 16) return ids.map(Number)
  }
  return null
}

const pairs = {
  id: 'pairs',
  plugin: 'pairs',
  buttons: [{ at: 'pairs', label: 'Show Pairs' }],
  init (ctx) {
    this.cards = null
    ctx.dispatch.onMessage({
      type: 'aj',
      message: 'mm',
      callback: ({ message }) => {
        const parts = (Array.isArray(message.value) ? message.value : String(message.raw || '').split('%')).map(String).filter(Boolean)
        const ids = parseCards(parts)
        if (ids) { this.cards = ids; ctx.surfaces.refresh('pairs') }
      }
    })
    ctx.dispatch.onMessage({ type: 'aj', message: 'rl', callback: () => { this.cards = null; ctx.surfaces.refresh('pairs') } })
  },
  view () {
    const rows = []
    if (!this.cards) {
      rows.push({ t: 'p', c: 'dim', text: 'Waiting for a round to start…' })
    } else {
      rows.push({ t: 'p', c: 'dim', text: 'Same letter = a pair. Laid out like the cards on the table.' })
      for (let r = 0; r < 4; r++) {
        rows.push({ t: 'row', items: this.cards.slice(r * 4, r * 4 + 4).map(cid => ({ id: 'card', label: LETTERS[(((cid - 1) % 8) + 8) % 8], style: 'normal' })) })
      }
    }
    return { title: 'Pairs', rows, w: 240 }
  }
}

module.exports = [pairs]
