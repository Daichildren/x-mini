import { useState } from 'react'
import { supabase } from '../lib/supabase'

export function Composer({ userId, onPosted }: { userId: string; onPosted: () => void }) {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!content.trim()) return
    setLoading(true)
    const { error } = await supabase
      .from('posts')
      .insert({ user_id: userId, content: content.trim() })
    setLoading(false)
    if (error) {
      alert(error.message)
      return
    }
    setContent('')
    onPosted()
  }

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <textarea
        placeholder="いまどうしてる？"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        maxLength={280}
        rows={3}
      />
      <div className="composer-bottom">
        <span className="counter">{content.length}/280</span>
        <button type="submit" disabled={loading || !content.trim()}>
          投稿
        </button>
      </div>
    </form>
  )
}
