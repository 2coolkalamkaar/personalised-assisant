# personalised-assisant

A modern, highly-aesthetic Command Center designed for developers, built on Next.js 15, Tailwind CSS, Prisma, and Gemini AI.

## Features Built
- **Dashboard Command Center**: Track your North Star goals and quickly document solutions throughout your day.
- **The Chronicle**: A minimalist Markdown-editor daily journal.
- **Evening AI Briefings**: A Next.js API cron endpoint (`/api/cron/review`) hits Gemini 2.5 Pro to evaluate your logs for the day against your overarching goals, dropping in an automated briefing note. 
- **The Neural Library**: RAG-aided conversational AI memory. Ask the library a question, and Gemini synthesizes an answer directly from your historical daily logs using the Prisma DB.

## Getting Started

1. Set up your \`.env\` file
```bash
GOOGLE_GENAI_API_KEY="your-gemini-key"
```

2. Sync the SQLite database:
```bash
npx prisma db push
```

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
