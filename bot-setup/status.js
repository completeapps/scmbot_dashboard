// Put this file next to your bot. Needs Node 18+.
// .env: SUPABASE_URL=...  SUPABASE_SECRET_KEY=...
module.exports = function reportStatus (bot) {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SECRET_KEY
  if (!url || !key) return console.log('Status reporting off: add Supabase values to .env')
  let since = null
  let timer = null

  async function send (online) {
    try {
      const res = await fetch(`${url}/rest/v1/bot_status`, {
        method: 'POST',
        headers: { apikey: key, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' },
        body: JSON.stringify({
          id: 1, online, health: bot.health ?? null,
          food: bot.food == null ? null : Math.round(bot.food),
          online_since: since, updated_at: new Date().toISOString()
        })
      })
      if (!res.ok) console.log('Status update failed:', res.status, await res.text())
    } catch (e) {
      console.log('Status update failed:', e.message)
    }
  }

  bot.once('spawn', () => {
    since = new Date().toISOString()
    send(true)
    timer = setInterval(() => send(true), 30000)
  })
  bot.once('end', () => { clearInterval(timer); send(false) })
}
