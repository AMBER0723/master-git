# Dynamic Portfolio (Next.js)

    npm install
    cp .env.example .env.local   # set ADMIN_TOKEN
    npm run dev

## Changing content (no redeploy)

Edit a single section:

    curl -X PUT http://localhost:3000/api/portfolio/skills \
      -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
      -d '["Go","AWS","Kubernetes"]'

Edit several at once:

    curl -X PUT http://localhost:3000/api/portfolio \
      -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
      -d '{"profile":{"name":"Me","headline":"Engineer","email":"me@x.com","about":"...","metaDescription":"..."}}'

Read: GET /api/portfolio and GET /api/portfolio/{profile|links|leetcode|experience|skills|projects|education|posts|contact}

## Going to production
- Vercel/serverless has a read-only filesystem: replace readStore/writeStore in lib/store.ts with a DB (Postgres, Supabase, MongoDB...).
- Or set API_URL to your own backend/CMS (Strapi, Sanity, Payload) that returns the same JSON at GET {API_URL}/portfolio.
