# SkillMaster

## Vercel
1. Ku shub faylasha GitHub (furaha `.env` ha ku darin).
2. Vercel: **Add New > Project**, dooro repo-ga.
3. Samee database PostgreSQL (tusaale Neon), ku dar Environment Variable: `DATABASE_URL`.
4. Riix **Deploy**.

## Kombiyuutarkaaga (Docker, Node 18+, Python)
    docker compose up -d
    pip install -r requirements.txt -r requirements-dev.txt
    uvicorn api.index:app --reload
    npm install && npm run dev      # terminal labaad

Macallin ka dhig: `python api/index.py promote MAGAC`

## Kahor dadweyne
Ku dar xaddid isku dayga login-ka. Jawaabaha Python server-ku ma xaqiijiyo (wuxuu aaminaa browser-ka).
