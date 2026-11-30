# Resuma

An exhaustive, structured AI resume review web app built with Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Recharts, Zod, and the Google Gemini API.

## Features

- **Flexible Input**: Drag-and-drop PDF or DOCX upload (up to 5 MB) or paste resume text directly, with optional target role, experience level (`Student` / `Entry` / `Mid` / `Senior`), and job description tailoring.
- **Privacy First**: Resumes are parsed and analyzed strictly in memory—never persisted to a database or disk.
- **15+ Structured Review Sections**:
  1. Overall Score (0–100) animated gauge, grade label, and verdict
  2. 10-Dimension Score Breakdown + Recharts Radar Chart
  3. Top 5 Priority Fixes ranked by High / Medium / Low impact
  4. Strengths with verbatim quoted resume excerpts
  5. Section-by-Section Analysis + Missing Recommended Sections
  6. Side-by-side Bullet-Point Rewrite Tool with one-click copy
  7. ATS Compatibility Audit (formatting, parsing risks, standard headings, file advice)
  8. Keyword Analysis with match percentage and found/missing chips
  9. Language & Writing Check (grammar, weak words, passive voice, tense, clichés, action verbs)
  10. Quantification Audit (metrics rate + unquantified bullet prompts)
  11. Formatting & Length Review (pages, words, readability, date consistency)
  12. Red Flags Detection
  13. Recruiter's 6-Second Scan
  14. 8–10 Likely Interview Questions with preparation tips
  15. Interactive Priority Action Checklist with live progress tracking
  16. Conditional Job Match section when a job description is provided
- **Exports & Themes**: Downloadable PDF report (`jspdf`), one-click summary copy, light and dark mode, sticky scroll-spy navigation.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Set `GEMINI_API_KEY` in `.env.local` with your key from [Google AI Studio](https://aistudio.google.com/).

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/app/api/review/route.ts` — Server route handling multipart/JSON parsing, extraction, Gemini API calls, and Zod validation.
- `src/lib/extract.ts` — In-memory PDF (`pdf-parse`) and DOCX (`mammoth`) text extraction and validation.
- `src/lib/gemini.ts` — Senior recruiter + ATS prompt, structured JSON invocation, and single-retry schema repair.
- `src/lib/schemas.ts` — Strict Zod schemas for the complete review payload.
- `src/lib/export-report.ts` — Client-side PDF report generator (`jspdf`) and summary formatter.
- `src/components/upload/` — Drag-and-drop upload and context form.
- `src/components/analyzing/` — Multi-step progress indicator.
- `src/components/results/` — Modular dashboard sections with scroll-spy navigation.
