import mammoth from "mammoth";
import { PDFParse } from "pdf-parse";

export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
export const MIN_RESUME_CHARS = 60;
export const MIN_RESUME_WORDS = 12;

export class ResumeExtractionError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.name = "ResumeExtractionError";
    this.statusCode = statusCode;
  }
}

export interface ExtractedResume {
  text: string;
  sourceType: "pdf" | "docx" | "text";
  fileName?: string;
  wordCount: number;
  estimatedPageCount: number;
}

function normalizeWhitespace(raw: string): string {
  return raw
    .replace(/\r\n/g, "\n")
    .replace(/\u0000/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function countWords(text: string): number {
  const matches = text.match(/\S+/g);
  return matches ? matches.length : 0;
}

export async function extractFromFile(file: File): Promise<ExtractedResume> {
  if (file.size === 0) {
    throw new ResumeExtractionError(
      "The uploaded file is empty. Please choose a valid PDF or DOCX resume."
    );
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new ResumeExtractionError(
      "File exceeds the 5 MB size limit. Please compress your resume or paste the text directly."
    );
  }

  const lowerName = file.name.toLowerCase();
  const mime = file.type.toLowerCase();

  const isPdf = lowerName.endsWith(".pdf") || mime === "application/pdf";
  const isDocx =
    lowerName.endsWith(".docx") ||
    mime ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

  if (!isPdf && !isDocx) {
    if (lowerName.endsWith(".doc")) {
      throw new ResumeExtractionError(
        "Legacy .doc files are not supported. Please save your resume as .docx or .pdf, or paste the text directly."
      );
    }
    throw new ResumeExtractionError(
      "Unsupported file format. Please upload a PDF (.pdf) or Word (.docx) file, or use the Paste Text tab."
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (isPdf) {
    let parser: PDFParse | null = null;
    try {
      parser = new PDFParse({ data: new Uint8Array(buffer) });
      const result = await parser.getText();
      const cleaned = normalizeWhitespace(result.text || "");
      const wordCount = countWords(cleaned);

      if (cleaned.length < MIN_RESUME_CHARS || wordCount < MIN_RESUME_WORDS) {
        throw new ResumeExtractionError(
          "This PDF appears to be scanned (image-only) or contains almost no selectable text. Please export a text-based PDF, upload a DOCX file, or paste your resume text."
        );
      }

      return {
        text: cleaned,
        sourceType: "pdf",
        fileName: file.name,
        wordCount,
        estimatedPageCount: Math.max(1, result.total || 1),
      };
    } catch (error) {
      if (error instanceof ResumeExtractionError) {
        throw error;
      }
      throw new ResumeExtractionError(
        "Could not read this PDF file. It may be corrupted or password-protected. Try re-exporting it or pasting the text directly."
      );
    } finally {
      if (parser) {
        await parser.destroy().catch(() => {});
      }
    }
  }

  // DOCX
  try {
    const result = await mammoth.extractRawText({ buffer });
    const cleaned = normalizeWhitespace(result.value || "");
    const wordCount = countWords(cleaned);

    if (cleaned.length < MIN_RESUME_CHARS || wordCount < MIN_RESUME_WORDS) {
      throw new ResumeExtractionError(
        "This DOCX file appears to have no readable text (it may only contain embedded images). Please paste your resume text or upload another file."
      );
    }

    return {
      text: cleaned,
      sourceType: "docx",
      fileName: file.name,
      wordCount,
      estimatedPageCount: Math.max(1, Math.round(wordCount / 450)),
    };
  } catch (error) {
    if (error instanceof ResumeExtractionError) {
      throw error;
    }
    throw new ResumeExtractionError(
      "Could not parse this DOCX file. Make sure it is a valid .docx document and not password-protected."
    );
  }
}

export function extractFromText(rawText: string): ExtractedResume {
  const cleaned = normalizeWhitespace(rawText);
  const wordCount = countWords(cleaned);

  if (cleaned.length < MIN_RESUME_CHARS || wordCount < MIN_RESUME_WORDS) {
    throw new ResumeExtractionError(
      "Please paste a complete resume (at least a few lines of experience, skills, or education) so we can give you an accurate review."
    );
  }

  if (cleaned.length > 100_000) {
    throw new ResumeExtractionError(
      "Resume text is unusually long (over 100,000 characters). Please trim it to your actual resume content."
    );
  }

  return {
    text: cleaned,
    sourceType: "text",
    wordCount,
    estimatedPageCount: Math.max(1, Math.round(wordCount / 450)),
  };
}
