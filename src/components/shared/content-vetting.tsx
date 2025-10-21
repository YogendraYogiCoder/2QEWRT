"use client";

import { useState } from "react";
import { assessContentSafety, AssessContentSafetyOutput } from "@/ai/flows/content-vetting-for-brand-safety";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

export function ContentVetting() {
  const [content, setContent] = useState("");
  const [guidelines, setGuidelines] = useState("");
  const [result, setResult] = useState<AssessContentSafetyOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const handleVetContent = async () => {
    if (!content || !guidelines) {
      // In a real app, use react-hook-form for validation
      alert("Please fill in both content and guidelines.");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const assessment = await assessContentSafety({ content, brandSafetyGuidelines: guidelines });
      setResult(assessment);
    } catch (error) {
      console.error("Error vetting content:", error);
      // Display an error toast in a real app
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Content Vetting</CardTitle>
        <CardDescription>
          Assess campaign content against your brand safety guidelines using AI.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-3">
          <Label htmlFor="guidelines">Brand Safety Guidelines</Label>
          <Textarea
            id="guidelines"
            placeholder="e.g., Avoid political content, no profanity, maintain a positive tone."
            value={guidelines}
            onChange={(e) => setGuidelines(e.target.value)}
            className="min-h-24"
          />
        </div>
        <div className="grid gap-3">
          <Label htmlFor="content">Campaign Content to Assess</Label>
          <Textarea
            id="content"
            placeholder="Paste the influencer's proposed post caption, script, or content here."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-32"
          />
        </div>
        <Button onClick={handleVetContent} disabled={loading}>
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          {loading ? "Assessing..." : "Vet Content"}
        </Button>
        
        {loading && !result && (
          <div className="flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        )}

        {result && (
          <Alert variant={result.isSafe ? "default" : "destructive"}>
            {result.isSafe ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            <AlertTitle>
              {result.isSafe ? "Content is Safe" : "Content Not Safe"}
            </AlertTitle>
            <AlertDescription>{result.reason}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
