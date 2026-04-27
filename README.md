# x-mini

X風の超シンプルなSNS。ログインしてつぶやくだけ。

- フロント: Vite + React + TypeScript
- バックエンド: Supabase (Auth + Postgres + RLS)
- デプロイ: GitHub Pages (Actions経由)

## ローカル開発

```bash
npm install
cp .env.example .env.local
# .env.local に Supabase の URL と anon key を記入
npm run dev
```

## Supabase セットアップ

1. https://supabase.com で新規プロジェクトを作る
2. **SQL Editor** で `supabase/schema.sql` の中身を貼って Run
3. **Authentication > Providers > Email** を有効化
   - 開発中は "Confirm email" を OFF にしておくと楽
4. **Project Settings > API** から `Project URL` と `anon public` key をコピー
5. `.env.local` に貼る

## GitHub Pages デプロイ

1. GitHubでリポジトリ作成（public）してpush
2. **Settings > Secrets and variables > Actions** に追加:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. **Settings > Pages > Source** を `GitHub Actions` に
4. main にpushすると自動でビルド&デプロイ
5. Supabase の **Authentication > URL Configuration** に Pages URL（`https://<user>.github.io/<repo>/`）を Site URL / Redirect URLs に追加

## セキュリティ

- `.env.local` は `.gitignore` 済。**絶対にコミットしない**
- `service_role` key は使わない（フロントには置かない）
- anon key は公開前提のキー。RLSで保護される
