const ready=['73','66','6','78','68','59','29','4','24','33']
const picks=(new URLSearchParams(location.search).get('five')||'').split(',')
const selection=picks.length===5&&new Set(picks).size===5&&picks.every(id=>ready.includes(id))?picks:ready.slice(0,5)
const featured=selection.map(id=>projects.findIndex(p=>p[4]===id))
