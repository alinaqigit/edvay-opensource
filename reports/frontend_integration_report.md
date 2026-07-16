# Edvay Frontend Integration Report: Single-Endpoint AI Architecture

This report documents the request and response body schemas for Edvay's backend API. The architecture has been simplified to a single endpoint (`/api/ai`), which generates both the educational content (via DeepSeek V4) and the corresponding concept image (via Ideogram 4.0 Turbo) inline, returning everything in one response.

---

## 1. Unified Completions API (`/api/ai`)

This endpoint acts as the single orchestrator. It fetches student metadata, calls DeepSeek V4 for grade-level explanations, triggers the Ideogram image generation inline, and outputs the final lesson block.

### 1.1 Request Schema
- **URL**: `/api/ai`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Body JSON Structure**:
  ```json
  {
    "prompt": "The search concept or learning topic to explain (required)."
  }
  ```
  > [!NOTE]
  > **Database Grade Integration**: The backend automatically retrieves the student's grade from the Supabase `pupil` table using request cookies, so there's no need to pass grade parameters.

---

### 1.2 Response Schema
The endpoint returns a structured JSON payload containing the generated text, Mermaid graph source, and the generated image URL (if the Ideogram key is configured):

```json
{
  "text1": "Markdown string containing the first part of the explanation.",
  "imagePrompt": "Action-focused description used for image generation (minimal text).",
  "imageUrl": "Direct URL of the generated image (or null if Ideogram key is missing).",
  "text2": "Markdown string containing the second part of the explanation.",
  "graph": "Optional string containing valid Mermaid.js diagram source code, or null if not needed.",
  "text": "Synthesized full text string (Text1 + Image URL/Prompt tag + Text2 + Mermaid code) preserved for backward compatibility.",
  "finishReason": "The completion stop reason (e.g., 'stop' or 'length').",
  "usage": {
    "prompt_tokens": 120,
    "completion_tokens": 340,
    "total_tokens": 460
  }
}
```

> [!TIP]
> **Backward Compatibility**: To support legacy frontends without code changes, the synthesized `text` field contains a `[IMAGE_GEN: ...]` tag. If the Ideogram key is present, this tag wraps the generated image URL. If missing, it wraps the raw `imagePrompt` itself. The frontend client parses and handles both cases gracefully.

---

## 2. Mermaid.js Integration Blueprint

When the frontend team is ready to render the optional flowchart, they can use the `graph` field from the API response and render it using the `mermaid` library.

### Step 2.1: Install dependency
```bash
npm install mermaid
```

### Step 2.2: Implement the Mermaid React Component
Create a reusable `Mermaid` component to dynamically render the chart string:

```tsx
import { useEffect, useRef } from "react";
import mermaid from "mermaid";

// Initialize Mermaid with Edvay's neutral/warm aesthetic
mermaid.initialize({
  startOnLoad: false,
  theme: "neutral",
  securityLevel: "loose",
  fontFamily: "Inter, sans-serif",
  look: "handDrawn", // gives a friendly sketch-like appearance (ideal for education!)
});

interface MermaidProps {
  chart: string;
}

export default function Mermaid({ chart }: MermaidProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!elementRef.current || !chart) return;

    // Reset processed state so Mermaid re-renders on chart change
    elementRef.current.removeAttribute("data-processed");
    
    try {
      mermaid.contentLoaded();
    } catch (error) {
      console.error("Mermaid parsing failed:", error);
    }
  }, [chart]);

  return (
    <div className="my-6 flex justify-center w-full overflow-x-auto rounded-[28px] border border-white/60 bg-white/40 p-6 shadow-sm backdrop-blur-md">
      <div className="mermaid text-center" ref={elementRef}>
        {chart}
      </div>
    </div>
  );
}
```

### Step 2.3: Rendering the New Response Flow
Once the UI is ready to render the new structure rather than parsing the full text string, the component layout in the response section should be structured as:

```tsx
export default function ResponseContainer({ responseData }: { responseData: any }) {
  const { text1, imageUrl, imagePrompt, text2, graph } = responseData;

  return (
    <div className="space-y-6 text-left">
      {/* 1. First Text Block */}
      <MarkdownResponse content={text1} />

      {/* 2. Concept Image (Directly bound from the response!) */}
      {imageUrl ? (
        <div className="my-4 overflow-hidden rounded-[28px]">
          <img src={imageUrl} alt="Concept Illustration" className="w-full h-auto object-cover" />
        </div>
      ) : (
        /* If no imageUrl was generated, display the visual prompt description text */
        <div className="my-4 rounded-[28px] border border-orange-200/50 bg-orange-50/30 p-6 text-sm text-orange-950 italic">
          <div className="text-[10px] font-bold uppercase tracking-wider text-orange-800 not-italic mb-1">
            Visual concept prompt (image disabled)
          </div>
          "{imagePrompt}"
        </div>
      )}

      {/* 3. Second Text Block */}
      <MarkdownResponse content={text2} />

      {/* 4. Optional Concept Graph (Rendered via Mermaid.js) */}
      {graph && <Mermaid chart={graph} />}
    </div>
  );
}
```
