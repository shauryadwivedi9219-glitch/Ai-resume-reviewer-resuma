"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  FileText,
  Lock,
  Sparkles,
  UploadCloud,
  X,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ExperienceLevel } from "@/lib/schemas";
import {
  SAMPLE_JOB_DESCRIPTION,
  SAMPLE_RESUME_TEXT,
} from "@/lib/sample-resume";
import { cn } from "@/lib/utils";

const MAX_BYTES = 5 * 1024 * 1024;

export interface UploadSubmission {
  mode: "file" | "text";
  file?: File;
  resumeText?: string;
  targetRole?: string;
  experienceLevel?: ExperienceLevel;
  jobDescription?: string;
}

interface UploadViewProps {
  onSubmit: (submission: UploadSubmission) => void;
  error?: string | null;
  onDismissError?: () => void;
  onRetry?: () => void;
}

export function UploadView({
  onSubmit,
  error,
  onDismissError,
  onRetry,
}: UploadViewProps) {
  const [activeTab, setActiveTab] = React.useState<"file" | "text">("file");
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [pastedText, setPastedText] = React.useState("");
  const [targetRole, setTargetRole] = React.useState("");
  const [experienceLevel, setExperienceLevel] = React.useState<string>("");
  const [jobDescription, setJobDescription] = React.useState("");
  const [isDragging, setIsDragging] = React.useState(false);
  const [localError, setLocalError] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const displayedError = localError || error;

  const validateAndSetFile = (file: File) => {
    setLocalError(null);
    onDismissError?.();

    const lower = file.name.toLowerCase();
    const validExt = lower.endsWith(".pdf") || lower.endsWith(".docx");
    if (!validExt) {
      setLocalError(
        "Unsupported file type. Please choose a PDF (.pdf) or Word (.docx) file."
      );
      return;
    }
    if (file.size === 0) {
      setLocalError("The selected file is empty. Please choose another file.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setLocalError(
        "File exceeds the 5 MB size limit. Please upload a smaller file or paste your text."
      );
      return;
    }
    setSelectedFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      validateAndSetFile(file);
    }
  };

  const handleLoadSample = () => {
    setLocalError(null);
    onDismissError?.();
    setActiveTab("text");
    setPastedText(SAMPLE_RESUME_TEXT);
    setTargetRole("Senior Frontend Engineer");
    setExperienceLevel("Mid");
    setJobDescription(SAMPLE_JOB_DESCRIPTION);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    onDismissError?.();

    if (activeTab === "file") {
      if (!selectedFile) {
        setLocalError(
          "Please drop or select a PDF or DOCX resume, or switch to the Paste Text tab."
        );
        return;
      }
      onSubmit({
        mode: "file",
        file: selectedFile,
        targetRole: targetRole.trim() || undefined,
        experienceLevel: experienceLevel
          ? (experienceLevel as ExperienceLevel)
          : undefined,
        jobDescription: jobDescription.trim() || undefined,
      });
      return;
    }

    if (pastedText.trim().length < 60) {
      setLocalError(
        "Please paste your full resume text (at least a few lines of experience or education)."
      );
      return;
    }

    onSubmit({
      mode: "text",
      resumeText: pastedText,
      targetRole: targetRole.trim() || undefined,
      experienceLevel: experienceLevel
        ? (experienceLevel as ExperienceLevel)
        : undefined,
      jobDescription: jobDescription.trim() || undefined,
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="space-y-8"
      >
        {/* Minimal Editorial Hero */}
        <div className="space-y-3 text-center">
          <h1 className="font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
            Every detail of your resume,{" "}
            <span className="italic text-accent">critiqued clearly.</span>
          </h1>
          <p className="mx-auto max-w-xl text-base text-muted-foreground">
            Upload your resume for an exhaustive ATS, impact, and line-by-line
            review—with concrete rewrites for every weak point.
          </p>
        </div>

        {/* Upload & Context Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_12px_32px_-12px_rgba(0,0,0,0.07)] dark:shadow-none sm:p-8 space-y-6"
        >
          {displayedError && (
            <Alert variant="destructive" className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="flex-1 space-y-1">
                <p className="font-medium">Unable to review resume</p>
                <p className="text-xs opacity-90">{displayedError}</p>
                {onRetry && (
                  <div className="pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={onRetry}
                      className="h-7 text-xs bg-card/60 hover:bg-card"
                    >
                      Retry previous analysis
                    </Button>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setLocalError(null);
                  onDismissError?.();
                }}
                aria-label="Dismiss error"
                className="rounded-lg p-1 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </Alert>
          )}

          <Tabs
            value={activeTab}
            onValueChange={(v) => {
              setActiveTab(v as "file" | "text");
              setLocalError(null);
              onDismissError?.();
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <TabsList aria-label="Resume input method">
                <TabsTrigger value="file">Upload PDF / DOCX</TabsTrigger>
                <TabsTrigger value="text">Paste text</TabsTrigger>
              </TabsList>

              <button
                type="button"
                onClick={handleLoadSample}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Try sample resume</span>
              </button>
            </div>

            <TabsContent value="file">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label="Upload resume file. Accepts PDF or DOCX up to 5 megabytes."
                className={cn(
                  "group relative flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-all",
                  isDragging
                    ? "border-accent bg-accent-soft/50"
                    : selectedFile
                    ? "border-emerald-300 bg-emerald-50/40 dark:border-emerald-800/70 dark:bg-emerald-950/20"
                    : "border-border bg-muted/30 hover:border-accent/50 hover:bg-muted/50"
                )}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) validateAndSetFile(file);
                  }}
                />

                {selectedFile ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-foreground">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatFileSize(selectedFile.size)} · Ready for review
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedFile(null);
                        if (fileInputRef.current) {
                          fileInputRef.current.value = "";
                        }
                      }}
                      className="text-xs"
                    >
                      Remove file
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-card text-muted-foreground shadow-xs transition-transform group-hover:scale-105 group-hover:text-accent">
                      <UploadCloud className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-foreground">
                        Drag &amp; drop your resume here, or{" "}
                        <span className="text-accent underline-offset-4 group-hover:underline">
                          browse files
                        </span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Supports PDF and DOCX up to 5 MB
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="text">
              <div className="space-y-2">
                <label
                  htmlFor="resume-text-area"
                  className="sr-only"
                >
                  Paste resume text
                </label>
                <Textarea
                  id="resume-text-area"
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste your full resume text here (header, summary, experience, education, skills)..."
                  className="min-h-[210px] resize-y font-sans text-sm leading-relaxed"
                />
                <p className="text-right text-xs text-muted-foreground">
                  {pastedText.trim()
                    ? `${pastedText.trim().split(/\s+/).length} words`
                    : "0 words"}
                </p>
              </div>
            </TabsContent>
          </Tabs>

          {/* Optional Target Context */}
          <div className="space-y-4 border-t border-border pt-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Optional Context for Deeper Tailoring
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="target-role"
                  className="text-sm font-medium text-foreground"
                >
                  Target role
                </label>
                <Input
                  id="target-role"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. Product Manager, Backend Engineer"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="experience-level"
                  className="text-sm font-medium text-foreground"
                >
                  Experience level
                </label>
                <Select
                  value={experienceLevel}
                  onValueChange={setExperienceLevel}
                >
                  <SelectTrigger id="experience-level">
                    <SelectValue placeholder="Select level (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Student">Student / Intern</SelectItem>
                    <SelectItem value="Entry">Entry (0–2 years)</SelectItem>
                    <SelectItem value="Mid">Mid-Level (3–6 years)</SelectItem>
                    <SelectItem value="Senior">Senior / Staff (7+ years)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="job-description"
                className="text-sm font-medium text-foreground"
              >
                Target job description{" "}
                <span className="font-normal text-muted-foreground">
                  (unlocks Job Match &amp; JD keyword gap audit)
                </span>
              </label>
              <Textarea
                id="job-description"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job posting to see your exact match percentage and missing requirements..."
                className="min-h-[100px] resize-y"
              />
            </div>
          </div>

          {/* Primary CTA + Privacy note */}
          <div className="flex flex-col items-center gap-3 pt-1">
            <Button type="submit" size="lg" className="w-full sm:w-auto sm:min-w-[240px]">
              <span>Review my resume</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Lock className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
              <span>
                Your resume is processed strictly in memory and never stored.
              </span>
            </p>
          </div>
        </form>
      </motion.div>
    </main>
  );
}
