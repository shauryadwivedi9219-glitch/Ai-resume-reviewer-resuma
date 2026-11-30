import { NextRequest, NextResponse } from "next/server";
import {
  extractFromFile,
  extractFromText,
  ResumeExtractionError,
} from "@/lib/extract";
import { generateResumeReview, GeminiReviewError } from "@/lib/gemini";
import { ExperienceLevelSchema, ReviewResponsePayload } from "@/lib/schemas";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let resumeText = "";
    let sourceType: "pdf" | "docx" | "text" = "text";
    let fileName: string | undefined;
    let wordCount = 0;
    let estimatedPageCount = 1;
    let targetRole: string | undefined;
    let experienceLevelRaw: string | undefined;
    let jobDescription: string | undefined;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file");
      const pastedText = formData.get("resumeText");
      const rawRole = formData.get("targetRole");
      const rawLevel = formData.get("experienceLevel");
      const rawJd = formData.get("jobDescription");

      targetRole = typeof rawRole === "string" ? rawRole.trim() : undefined;
      experienceLevelRaw =
        typeof rawLevel === "string" && rawLevel.trim()
          ? rawLevel.trim()
          : undefined;
      jobDescription =
        typeof rawJd === "string" && rawJd.trim() ? rawJd.trim() : undefined;

      if (file instanceof File && file.name) {
        const extracted = await extractFromFile(file);
        resumeText = extracted.text;
        sourceType = extracted.sourceType;
        fileName = extracted.fileName;
        wordCount = extracted.wordCount;
        estimatedPageCount = extracted.estimatedPageCount;
      } else if (typeof pastedText === "string" && pastedText.trim()) {
        const extracted = extractFromText(pastedText);
        resumeText = extracted.text;
        sourceType = extracted.sourceType;
        wordCount = extracted.wordCount;
        estimatedPageCount = extracted.estimatedPageCount;
      } else {
        return NextResponse.json(
          {
            error:
              "Please upload a PDF or DOCX file, or paste your resume text before submitting.",
          },
          { status: 400 }
        );
      }
    } else if (contentType.includes("application/json")) {
      const body = await request.json();
      const pastedText =
        typeof body?.resumeText === "string" ? body.resumeText : "";
      const extracted = extractFromText(pastedText);
      resumeText = extracted.text;
      sourceType = extracted.sourceType;
      wordCount = extracted.wordCount;
      estimatedPageCount = extracted.estimatedPageCount;

      targetRole =
        typeof body?.targetRole === "string"
          ? body.targetRole.trim()
          : undefined;
      experienceLevelRaw =
        typeof body?.experienceLevel === "string" && body.experienceLevel.trim()
          ? body.experienceLevel.trim()
          : undefined;
      jobDescription =
        typeof body?.jobDescription === "string" && body.jobDescription.trim()
          ? body.jobDescription.trim()
          : undefined;
    } else {
      return NextResponse.json(
        { error: "Unsupported request format." },
        { status: 415 }
      );
    }

    let experienceLevel;
    if (experienceLevelRaw) {
      const parsedLevel = ExperienceLevelSchema.safeParse(experienceLevelRaw);
      if (!parsedLevel.success) {
        return NextResponse.json(
          {
            error:
              "Invalid experience level. Choose Student, Entry, Mid, or Senior.",
          },
          { status: 400 }
        );
      }
      experienceLevel = parsedLevel.data;
    }

    const review = await generateResumeReview({
      resumeText,
      sourceType,
      fileName,
      wordCount,
      estimatedPageCount,
      targetRole,
      experienceLevel,
      jobDescription,
    });

    const payload: ReviewResponsePayload = {
      review,
      meta: {
        sourceType,
        fileName,
        wordCount,
        estimatedPageCount,
        targetRole: targetRole || undefined,
        experienceLevel,
        hasJobDescription: Boolean(jobDescription),
        analyzedAt: new Date().toISOString(),
      },
    };

    return NextResponse.json(payload, { status: 200 });
  } catch (error) {
    if (error instanceof ResumeExtractionError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode }
      );
    }
    if (error instanceof GeminiReviewError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode }
      );
    }
    console.error("Unexpected /api/review error:", error);
    return NextResponse.json(
      {
        error:
          "Something went wrong while analyzing your resume. Please try again.",
      },
      { status: 500 }
    );
  }
}
