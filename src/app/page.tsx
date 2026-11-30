"use client";

import * as React from "react";
import { AnalyzingView } from "@/components/analyzing/analyzing-view";
import { Header } from "@/components/header";
import { ResultsDashboard } from "@/components/results/results-dashboard";
import { UploadSubmission, UploadView } from "@/components/upload/upload-view";
import { ReviewResponsePayload } from "@/lib/schemas";

type ViewState = "upload" | "analyzing" | "results";

export default function HomePage() {
  const [view, setView] = React.useState<ViewState>("upload");
  const [error, setError] = React.useState<string | null>(null);
  const [activeFileName, setActiveFileName] = React.useState<string | undefined>(
    undefined
  );
  const [result, setResult] = React.useState<ReviewResponsePayload | null>(null);
  const lastSubmissionRef = React.useRef<UploadSubmission | null>(null);

  const handleSubmit = async (submission: UploadSubmission) => {
    setError(null);
    lastSubmissionRef.current = submission;
    setActiveFileName(submission.file?.name);
    setView("analyzing");

    try {
      let response: Response;

      if (submission.mode === "file" && submission.file) {
        const formData = new FormData();
        formData.append("file", submission.file);
        if (submission.targetRole) {
          formData.append("targetRole", submission.targetRole);
        }
        if (submission.experienceLevel) {
          formData.append("experienceLevel", submission.experienceLevel);
        }
        if (submission.jobDescription) {
          formData.append("jobDescription", submission.jobDescription);
        }
        response = await fetch("/api/review", {
          method: "POST",
          body: formData,
        });
      } else {
        response = await fetch("/api/review", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            resumeText: submission.resumeText,
            targetRole: submission.targetRole,
            experienceLevel: submission.experienceLevel,
            jobDescription: submission.jobDescription,
          }),
        });
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Could not complete the resume review. Please try again."
        );
      }

      setResult(data as ReviewResponsePayload);
      setView("results");
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", window.location.pathname);
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Network error while contacting the review service.";
      setError(message);
      setView("upload");
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    setActiveFileName(undefined);
    setView("upload");
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", window.location.pathname);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const handleRetry = () => {
    if (lastSubmissionRef.current) {
      handleSubmit(lastSubmissionRef.current);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header showReset={view === "results"} onReset={handleReset} />

      {view === "upload" && (
        <UploadView
          onSubmit={handleSubmit}
          error={error}
          onDismissError={() => setError(null)}
          onRetry={lastSubmissionRef.current ? handleRetry : undefined}
        />
      )}

      {view === "analyzing" && (
        <AnalyzingView
          fileName={activeFileName}
          onCancel={() => setView("upload")}
        />
      )}

      {view === "results" && result && <ResultsDashboard data={result} />}
    </div>
  );
}
