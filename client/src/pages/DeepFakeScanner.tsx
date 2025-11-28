import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, Loader2, AlertCircle, CheckCircle2, AlertTriangle, Shield, Info, ChevronDown, Gauge, Film, Sun, Eye, Mic2, Fingerprint } from "lucide-react";
import { motion } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { DeepfakeAnalysisResult } from "@shared/schema";
import { Progress } from "@/components/ui/progress";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// Knowledge base for technical terms
const TECH_EXPLANATIONS = {
  noiseAnalysis: "Examines pixel-level patterns to detect AI generation artifacts. Real cameras produce natural noise; AI-generated images often have inconsistent noise patterns.",
  frameConsistency: "For videos, checks if each frame maintains consistency with adjacent frames. Deepfakes often have subtle frame-to-frame discontinuities.",
  lightShadow: "Analyzes how light and shadows interact with surfaces. Deepfakes struggle to perfectly replicate realistic lighting and shadow patterns.",
  facialLandmarks: "Examines facial geometry and proportions. AI face generation can create anatomically impossible combinations of facial features.",
  audioLipSync: "Verifies audio matches lip movements. One of the strongest deepfake indicators—AI often fails to perfectly sync voice with mouth movements.",
  compressionFingerprint: "Detects compression artifacts that vary between authentic and manipulated media. Different tools leave different digital signatures.",
};

export default function DeepFakeScanner() {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<DeepfakeAnalysisResult | null>(null);
  const [showHowItWorks, setShowHowItWorks] = useState(true);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      
      // Create preview for images
      if (selectedFile.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(selectedFile);
      } else {
        setPreview(selectedFile.name);
      }
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif"],
      "video/*": [".mp4", ".avi", ".mov", ".webm"],
    },
    maxFiles: 1,
  });

  const scanMutation = useMutation({
    mutationFn: async (mediaFile: File) => {
      const formData = new FormData();
      formData.append("media", mediaFile);

      const response = await fetch("/api/deepfake-scan", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: "Failed to analyze media" }));
        throw new Error(error.error || "Failed to analyze media");
      }

      return response.json() as Promise<DeepfakeAnalysisResult>;
    },
    onSuccess: (data) => {
      setResult(data);
    },
    onError: (error) => {
      console.error("Deepfake scan error:", error);
    },
  });

  const handleScan = () => {
    if (!file) return;
    setResult(null);
    scanMutation.mutate(file);
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case "authentic":
        return "text-green-600 dark:text-green-400";
      case "likely_manipulated":
        return "text-yellow-600 dark:text-yellow-400";
      case "likely_deepfake":
        return "text-red-600 dark:text-red-400";
      default:
        return "text-gray-600";
    }
  };

  const getVerdictIcon = (verdict: string) => {
    switch (verdict) {
      case "authentic":
        return <CheckCircle2 className="w-8 h-8 text-green-600" />;
      case "likely_manipulated":
        return <AlertTriangle className="w-8 h-8 text-yellow-600" />;
      case "likely_deepfake":
        return <AlertCircle className="w-8 h-8 text-red-600" />;
      default:
        return <Shield className="w-8 h-8 text-gray-600" />;
    }
  };

  const getRiskLevelColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "low":
        return "bg-green-100 dark:bg-green-900/30 border-green-300 dark:border-green-700 text-green-900 dark:text-green-100";
      case "medium":
        return "bg-blue-100 dark:bg-blue-900/30 border-blue-300 dark:border-blue-700 text-blue-900 dark:text-blue-100";
      case "high":
        return "bg-orange-100 dark:bg-orange-900/30 border-orange-300 dark:border-orange-700 text-orange-900 dark:text-orange-100";
      case "critical":
        return "bg-red-100 dark:bg-red-900/30 border-red-300 dark:border-red-700 text-red-900 dark:text-red-100";
      default:
        return "bg-gray-100 dark:bg-gray-900/30 border-gray-300 dark:border-gray-700";
    }
  };

  const getContentTypeLabel = (contentType: string) => {
    switch (contentType) {
      case "raw_authentic":
        return "Raw & Authentic";
      case "lightly_edited":
        return "Lightly Edited";
      case "heavily_edited":
        return "Heavily Edited";
      case "ai_enhanced":
        return "AI Enhanced";
      case "ai_generated":
        return "AI Generated";
      case "deepfake":
        return "Deepfake Detected";
      default:
        return "Unknown";
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl font-heading font-bold">DeepFake Pulse Scanner</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Advanced multi-layer AI analysis to detect deepfakes and media manipulation. 
              We examine pixel-level patterns, facial landmarks, lighting consistency, and more.
            </p>
          </div>

          {/* How It Works Section */}
          <Collapsible open={showHowItWorks} onOpenChange={setShowHowItWorks}>
            <Card className="p-6 bg-card border-2 border-primary/30 backdrop-blur-sm">
              <CollapsibleTrigger className="w-full">
                <div className="flex items-center justify-between hover-elevate cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Info className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">
                      Understanding the Analysis
                    </h2>
                  </div>
                  <ChevronDown 
                    className={`w-5 h-5 text-primary transition-transform ${showHowItWorks ? 'rotate-180' : ''}`}
                  />
                </div>
              </CollapsibleTrigger>

              <CollapsibleContent className="mt-6 space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">What We Check</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our AI analyzes six different aspects of your media to detect deepfakes, AI-generated content, and heavy manipulation. We distinguish between AI-generated images (never captured by a real camera) and edited real photos (images from real cameras that were later altered).
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Noise Analysis */}
                  <div className="p-4 rounded-lg bg-surface border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Gauge className="w-5 h-5 text-primary" />
                      <h4 className="font-semibold text-sm text-foreground">Pixel Noise Analysis</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <strong>What is it?</strong> Examines random pixel-level color variations that naturally occur from camera sensors.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Detects AI-generated:</strong> AI images have uniform, mathematically generated noise that looks "too perfect." Real cameras produce random, chaotic noise patterns unique to each sensor.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Detects edited:</strong> When real images are heavily edited (face swaps, object removal), the edited regions show different noise patterns than surrounding authentic areas.
                    </p>
                  </div>

                  {/* Frame Consistency */}
                  <div className="p-4 rounded-lg bg-surface border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Film className="w-5 h-5 text-primary" />
                      <h4 className="font-semibold text-sm text-foreground">Frame Consistency (Videos)</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <strong>What is it?</strong> Tracks how objects and scenes change naturally between consecutive video frames.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Detects deepfakes:</strong> AI-generated videos have frame-to-frame "flicker" and temporal inconsistencies because each frame is generated independently. Real videos show smooth, physically accurate motion.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Detects splicing:</strong> When deepfake videos combine different source videos, frame boundaries show discontinuities in motion, light, or background consistency.
                    </p>
                  </div>

                  {/* Light/Shadow */}
                  <div className="p-4 rounded-lg bg-surface border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Sun className="w-5 h-5 text-primary" />
                      <h4 className="font-semibold text-sm text-foreground">Light & Shadow Consistency</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <strong>What is it?</strong> Analyzes how light sources interact with all objects—shadows should align with light direction, reflections should match surface angles.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Detects AI-generated:</strong> AI struggles with complex lighting physics. Shadows might point in impossible directions, or multiple light sources might not cast consistent shadows. AI doesn't truly understand physics.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Detects edited:</strong> Pasted faces or objects in edited images show mismatched lighting—they're lit from a different angle than their surroundings, or shadows don't align properly.
                    </p>
                  </div>

                  {/* Facial Landmarks */}
                  <div className="p-4 rounded-lg bg-surface border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Eye className="w-5 h-5 text-primary" />
                      <h4 className="font-semibold text-sm text-foreground">Facial Landmark Analysis</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <strong>What is it?</strong> Measures facial proportions—eye width, nose position, jaw alignment, face symmetry—comparing them to biological norms.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Detects AI-generated:</strong> AI creates anatomically impossible faces: eyes too far apart, features that don't align naturally, or unnaturally perfect symmetry. AI generates from statistical patterns, not real biology.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Does NOT flag edited:</strong> Real face edits (makeup, filters, slight adjustments) preserve correct anatomy. We only flag faces that violate human biology.
                    </p>
                  </div>

                  {/* Audio-Lip Sync */}
                  <div className="p-4 rounded-lg bg-surface border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Mic2 className="w-5 h-5 text-primary" />
                      <h4 className="font-semibold text-sm text-foreground">Audio-Lip Synchronization (Videos)</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <strong>What is it?</strong> Checks if mouth movements align with spoken words—phonemes should sync with lip positions.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Detects deepfakes:</strong> This is a STRONGEST indicator. AI lip-sync tools lag behind real speech by 40-100ms, or create mismatched mouth shapes for certain sounds. Real people naturally sync audio and video.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Detects dubbed/edited:</strong> When audio is replaced or edited separately, sync fails. This catches deepfakes and voice replacement manipulation.
                    </p>
                  </div>

                  {/* Compression Fingerprint */}
                  <div className="p-4 rounded-lg bg-surface border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Fingerprint className="w-5 h-5 text-primary" />
                      <h4 className="font-semibold text-sm text-foreground">Compression & Generation Fingerprint</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <strong>What is it?</strong> Detects digital "fingerprints"—patterns left by creation tools, AI models, and compression algorithms.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Detects AI-generated:</strong> Different AI models (DALL-E, Midjourney, Stable Diffusion) leave distinctive statistical patterns. AI images have characteristic "artifacts" that differ from real camera compression.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Detects edited:</strong> Editing tools and splicing leave different compression signatures. Pasted regions show boundary artifacts or inconsistent quantization with surroundings.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-surface border border-primary/20">
                  <div className="flex items-start gap-2">
                    <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">
                      <strong>Key Distinction:</strong> AI-generated images come directly from algorithms and violate natural physics (impossible anatomy, unnatural noise). Edited real images preserve biological reality but show editing artifacts (boundary seams, lighting mismatches, compression inconsistencies). We're optimized to catch both while minimizing false positives on legitimate edits.
                    </p>
                  </div>
                </div>
              </CollapsibleContent>
            </Card>
          </Collapsible>

          {/* Upload Section */}
          <Card className="p-8 shadow-lg bg-gradient-to-br from-blue-950/50 via-purple-900/40 to-blue-900/50 backdrop-blur-sm border border-purple-500/20">
            <div className="space-y-6">
              {!preview ? (
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
                    isDragActive
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50 hover:bg-accent/50"
                  }`}
                  data-testid="dropzone-deepfake"
                >
                  <input {...getInputProps()} data-testid="input-deepfake-media" />
                  <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-lg font-medium mb-2">
                    {isDragActive ? "Drop the media here" : "Drag & drop an image or video"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    or click to browse (Images: PNG, JPG, WebP | Videos: MP4, AVI, MOV, WebM)
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {preview.startsWith("data:") ? (
                    <div className="relative rounded-lg overflow-hidden border border-border">
                      <img
                        src={preview}
                        alt="Media preview"
                        className="w-full h-auto max-h-96 object-contain bg-muted"
                        data-testid="img-deepfake-preview"
                      />
                    </div>
                  ) : (
                    <div className="p-4 rounded-lg bg-muted text-center">
                      <p className="font-medium">{preview}</p>
                      <p className="text-sm text-muted-foreground mt-2">Video file selected</p>
                    </div>
                  )}

                  <Button
                    onClick={handleScan}
                    disabled={scanMutation.isPending}
                    className="w-full font-medium text-base h-12"
                    data-testid="button-scan-deepfake"
                  >
                    {scanMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Scanning for Deepfakes...
                      </>
                    ) : (
                      <>
                        <Shield className="w-4 h-4 mr-2" />
                        Analyze Media
                      </>
                    )}
                  </Button>

                  {scanMutation.isError && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-3 rounded-lg bg-destructive/10 border border-destructive/50"
                      data-testid="text-deepfake-error"
                    >
                      <p className="text-sm text-destructive">
                        {scanMutation.error instanceof Error
                          ? scanMutation.error.message
                          : "Failed to analyze media"}
                      </p>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          </Card>

          {/* Results Section */}
          {result && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="space-y-6"
            >
              {/* Verdict Card */}
              <Card className="p-8 border-2">
                <div className="flex items-center gap-4 mb-6">
                  {getVerdictIcon(result.verdict)}
                  <div className="flex-1">
                    <h2 className="text-2xl font-heading font-bold">
                      {result.verdict === "authentic"
                        ? "Likely Authentic"
                        : result.verdict === "likely_manipulated"
                        ? "Likely Manipulated"
                        : "Likely Deepfake"}
                    </h2>
                    <p className="text-muted-foreground">{result.summary}</p>
                  </div>
                </div>

                {/* Content Type Badge */}
                {result.contentType && (
                  <div className="mb-6 p-4 rounded-lg border-2" style={{ borderColor: "var(--primary)" }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Image Classification</p>
                        <p className="text-lg font-bold text-foreground">{getContentTypeLabel(result.contentType)}</p>
                      </div>
                      {result.riskLevel && (
                        <div className={`px-4 py-2 rounded-lg border font-semibold text-sm ${getRiskLevelColor(result.riskLevel)}`}>
                          {result.riskLevel.charAt(0).toUpperCase() + result.riskLevel.slice(1)} Risk
                        </div>
                      )}
                    </div>
                    {result.confidence !== undefined && (
                      <div className="mt-3">
                        <p className="text-xs text-muted-foreground mb-1">Analysis Confidence</p>
                        <div className="flex items-center gap-2">
                          <Progress value={result.confidence} className="flex-1 h-2" />
                          <span className="text-xs font-semibold">{result.confidence}%</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Manipulation Score */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Manipulation Score</span>
                    <span className={`text-2xl font-bold ${getVerdictColor(result.verdict)}`}>
                      {result.manipulationScore}%
                    </span>
                  </div>
                  <Progress value={result.manipulationScore} className="h-3" />
                  <p className="text-xs text-muted-foreground">
                    {result.manipulationScore < 35
                      ? "Low risk - Media appears authentic"
                      : result.manipulationScore < 65
                      ? "Moderate risk - Further review recommended"
                      : "High risk - Potential deepfake or manipulation"}
                  </p>
                </div>

                {/* Clear Interpretation Guide */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold mb-3">What Does This Mean?</h3>
                  <div className="space-y-2 text-sm">
                    {result.verdict === "authentic" ? (
                      <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                        <p className="text-green-900 dark:text-green-100">
                          <strong>This media shows strong signs of being authentic.</strong> The analysis detected natural patterns consistent with real cameras or original footage. However, no test is 100% conclusive—advanced deepfakes may still evade detection.
                        </p>
                      </div>
                    ) : result.verdict === "likely_manipulated" ? (
                      <div className="p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
                        <p className="text-yellow-900 dark:text-yellow-100">
                          <strong>This media shows moderate signs of manipulation or editing.</strong> Some analysis layers detected inconsistencies, but they're not conclusive enough for a definitive deepfake verdict. The media may be edited, compressed, or simply low-quality. Human verification is recommended.
                        </p>
                      </div>
                    ) : (
                      <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                        <p className="text-red-900 dark:text-red-100">
                          <strong>This media shows strong signs of being a deepfake or heavily manipulated.</strong> Multiple analysis layers detected significant inconsistencies typical of AI-generated content. Treat this media with extreme skepticism and do not share without verification.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </Card>

              {/* Analysis Details Header */}
              <div>
                <h3 className="text-lg font-heading font-semibold mb-4">Detailed Analysis</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Below are the six AI analysis layers used to detect deepfakes and manipulation. Each layer is weighted differently in the final score.
                </p>
              </div>

              {/* Analysis Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Noise Analysis */}
                {result.noiseAnalysis && (
                  <Card className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold">Pixel Noise Analysis</h3>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <p>{TECH_EXPLANATIONS.noiseAnalysis}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Progress value={result.noiseAnalysis.score} className="mb-2" />
                    <p className="text-xs text-muted-foreground">{result.noiseAnalysis.details}</p>
                  </Card>
                )}

                {/* Frame Consistency */}
                {result.fileType === "video" && result.frameconsistency && (
                  <Card className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold">Frame Consistency</h3>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <p>{TECH_EXPLANATIONS.frameConsistency}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Progress value={result.frameconsistency.score} className="mb-2" />
                    <p className="text-xs text-muted-foreground">{result.frameconsistency.details}</p>
                  </Card>
                )}

                {/* Light/Shadow Analysis */}
                {result.lightShadow && (
                  <Card className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold">Light/Shadow Consistency</h3>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <p>{TECH_EXPLANATIONS.lightShadow}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Progress value={result.lightShadow.score} className="mb-2" />
                    <p className="text-xs text-muted-foreground">{result.lightShadow.details}</p>
                  </Card>
                )}

                {/* Facial Landmarks */}
                {result.facialLandmarks && (
                  <Card className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold">Facial Landmark Analysis</h3>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <p>{TECH_EXPLANATIONS.facialLandmarks}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Progress value={result.facialLandmarks.score} className="mb-2" />
                    <p className="text-xs text-muted-foreground">{result.facialLandmarks.details}</p>
                  </Card>
                )}

                {/* Audio Lip Sync */}
                {result.fileType === "video" && result.audioLipSync && (
                  <Card className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold">Audio-Lip Sync</h3>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <p>{TECH_EXPLANATIONS.audioLipSync}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Progress value={result.audioLipSync.score} className="mb-2" />
                    <p className="text-xs text-muted-foreground">{result.audioLipSync.details}</p>
                  </Card>
                )}

                {/* Compression Fingerprint */}
                {result.compressionFingerprint && (
                  <Card className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold">Compression Fingerprint</h3>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <p>{TECH_EXPLANATIONS.compressionFingerprint}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Progress value={result.compressionFingerprint.score} className="mb-2" />
                    <p className="text-xs text-muted-foreground">{result.compressionFingerprint.details}</p>
                  </Card>
                )}
              </div>

              {/* New Scan Button */}
              <Button
                onClick={() => {
                  setFile(null);
                  setPreview(null);
                  setResult(null);
                }}
                variant="outline"
                className="w-full"
                data-testid="button-scan-again"
              >
                Scan Another Media
              </Button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
