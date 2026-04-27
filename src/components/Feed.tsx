import { useEffect, useState, useCallback } from 'react'
import { supabase, type Post } from '../lib/supabase'

export function Feed({
  currentUserId,
  refreshKey,
}: {
  currentUserId: string
  refreshKey: number
}) {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100)
    if (!error && data) setPosts(data as Post[])
    setLoading(false)
  }, [])

  useEffect(() => {
    load()
  }, [load, refreshKey])

  async function handleDelete(id: string) {
    if (!confirm('削除しますか？')) return
    const { error } = await supabase.from('posts').delete().eq('id', id)
    if (error) alert(error.message)
    else load()
  }

  if (loading && posts.length === 0) return <p className="empty">読み込み中...</p>
  if (posts.length === 0) return <p className="empty">まだ投稿がない。最初のひとことを書こう。</p>

  return (
    <ul className="feed">
      {posts.map((p) => (
        <li key={p.id} className="post">
          <div className="post-meta">
            <span className="post-user">{p.user_id.slice(0, 8)}</span>
            <span className="post-time">{new Date(p.created_at).toLocaleString('ja-JP')}</span>
          </div>
          <p className="post-content">{p.content}</p>
          {p.user_id === currentUserId && (
            <button className="link danger" onClick={() => handleDelete(p.id)}>
              削除
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}
