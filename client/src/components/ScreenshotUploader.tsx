import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, Loader2, Image as ImageIcon, X } from "lucide-react";
import { motion } from "framer-motion";
import { VerdictDisplay } from "./VerdictDisplay";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { FactCheck } from "@shared/schema";

export function ScreenshotUploader() {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<FactCheck | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".webp"],
    },
    maxFiles: 1,
  });

  const verifyMutation = useMutation({
    mutationFn: async (imageFile: File) => {
      const formData = new FormData();
      formData.append("image", imageFile);
      
      const response = await fetch("/api/screenshot", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: "Failed to verify screenshot" }));
        const errorMessage = error.error || error.details || "Failed to verify screenshot";
        throw new Error(errorMessage);
      }

      return response.json() as Promise<FactCheck>;
    },
    onSuccess: (data) => {
      setResult(data);
    },
    onError: (error) => {
      console.error("Screenshot verification error:", error);
    },
  });

  const handleVerify = () => {
    if (!file) return;
    setResult(null);
    verifyMutation.mutate(file);
  };

  const handleClear = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-8 shadow-lg bg-gradient-to-br from-blue-950/50 via-cyan-900/40 to-blue-900/50 backdrop-blur-sm border border-cyan-500/20">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-full">
                <ImageIcon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-heading font-bold">Screenshot Fact-Checker</h3>
                <p className="text-sm text-muted-foreground">
                  Upload a screenshot to verify claims within it
                </p>
              </div>
            </div>

            {!preview ? (
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
                  isDragActive
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50 hover:bg-accent/50"
                }`}
                data-testid="dropzone-screenshot"
              >
                <input {...getInputProps()} data-testid="input-screenshot" />
                <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-medium mb-2">
                  {isDragActive ? "Drop the image here" : "Drag & drop a screenshot"}
                </p>
                <p className="text-sm text-muted-foreground">
                  or click to browse (PNG, JPG, JPEG, WebP)
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-lg overflow-hidden border border-border">
                  <img
                    src={preview}
                    alt="Screenshot preview"
                    className="w-full h-auto max-h-96 object-contain bg-muted"
                    data-testid="img-preview"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={handleClear}
                    data-testid="button-clear-image"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                <Button
                  onClick={handleVerify}
                  disabled={verifyMutation.isPending}
                  className="w-full font-medium text-base h-12"
                  data-testid="button-verify-screenshot"
                >
                  {verifyMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing Screenshot...
                    </>
                  ) : (
                    <>
                      <ImageIcon className="w-4 h-4 mr-2" />
                      Verify Screenshot
                    </>
                  )}
                </Button>

                {verifyMutation.isError && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-3 rounded-lg bg-destructive/10 border border-destructive/50"
                    data-testid="text-error"
                  >
                    <p className="text-sm text-destructive">
                      {verifyMutation.error instanceof Error
                        ? verifyMutation.error.message.includes("quota")
                          ? "API quota exceeded. Please try again later or verify a text claim instead."
                          : verifyMutation.error.message
                        : "Failed to verify screenshot. Please try again."}
                    </p>
                  </motion.div>
                )}
              </div>
            )}
          </div>
        </Card>
      </motion.div>

      {result && <VerdictDisplay factCheck={result} />}
    </div>
  );
}
