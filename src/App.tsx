import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import { Auth } from './components/Auth'
import { Composer } from './components/Composer'
import { Feed } from './components/Feed'

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  if (!session) return <Auth />

  return (
    <div className="app">
      <header className="header">
        <h1>x-mini</h1>
        <div className="header-right">
          <span className="me">{session.user.email}</span>
          <button className="link" onClick={() => supabase.auth.signOut()}>
            ログアウト
          </button>
        </div>
      </header>
      <main>
        <Composer userId={session.user.id} onPosted={() => setRefreshKey((k) => k + 1)} />
        <Feed currentUserId={session.user.id} refreshKey={refreshKey} />
      </main>
    </div>
  )
}
