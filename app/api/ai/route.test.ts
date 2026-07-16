import { describe, it, expect, vi, beforeEach } from "vitest";
import { POST as completionsHandler } from "./route";
import { NextRequest } from "next/server";
import { cookies } from "next/headers";

vi.mock("next/headers", () => ({
  cookies: vi.fn(),
}));

const mocks = vi.hoisted(() => {
  const mockGetUser = vi.fn();
  const mockInsert = vi.fn();
  const mockMaybeSingle = vi.fn();
  const mockEq = vi.fn().mockReturnValue({ maybeSingle: mockMaybeSingle });
  const mockSelect = vi.fn().mockReturnValue({ eq: mockEq });
  const mockFrom = vi.fn().mockImplementation((table: string) => {
    if (table === "pupil") {
      return { select: mockSelect };
    }
    return { insert: mockInsert };
  });

  return {
    mockGetUser,
    mockInsert,
    mockMaybeSingle,
    mockEq,
    mockSelect,
    mockFrom,
  };
});

vi.mock("@supabase/ssr", () => ({
  createServerClient: vi.fn().mockReturnValue({
    auth: { getUser: mocks.mockGetUser },
    from: mocks.mockFrom,
  }),
}));

vi.mock("../../../lib/ai-image-generator", () => ({
  generateImageURL: vi.fn((prompt) => {
    const key = process.env.IDEOGRAM_API_KEY;
    if (!key) return Promise.resolve(null);
    return Promise.resolve("https://mock.ideogram.ai/image.png");
  }),
}));

describe("Completions API Route", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.DEEPSEEK_API_KEY = "";
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://mock.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "mock-key";

    // Setup standard cookies mock
    (cookies as any).mockResolvedValue({
      getAll: () => [],
      set: () => {},
    });
  });

  it("should return 400 if prompt is missing", async () => {
    mocks.mockGetUser.mockResolvedValue({ data: { user: { id: "user_123" } }, error: null });
    mocks.mockMaybeSingle.mockResolvedValue({ data: { grade: "5" }, error: null });
    mocks.mockInsert.mockResolvedValue({ error: null });

    const req = new NextRequest("http://localhost/api/ai", {
      method: "POST",
      body: JSON.stringify({}),
    });
    const res = await completionsHandler(req);
    expect(res.status).toBe(400);
    const data = (await res.json()) as { error?: string };
    expect(data.error).toBe("Prompt is required.");

    // Verify it logged the failure
    expect(mocks.mockInsert).toHaveBeenCalledWith([
      expect.objectContaining({
        success: false,
        error_message: "Prompt is required.",
      }),
    ]);
  });

  it("should return 401 if user is unauthorized", async () => {
    mocks.mockGetUser.mockResolvedValue({ data: { user: null }, error: new Error("Unauthorized") });
    mocks.mockInsert.mockResolvedValue({ error: null });

    const req = new NextRequest("http://localhost/api/ai", {
      method: "POST",
      body: JSON.stringify({ prompt: "Test prompt" }),
    });
    const res = await completionsHandler(req);
    expect(res.status).toBe(401);
    const data = (await res.json()) as { error?: string };
    expect(data.error).toBe("Unauthorized.");

    // Verify it logged the failure
    expect(mocks.mockInsert).toHaveBeenCalledWith([
      expect.objectContaining({
        success: false,
        error_message: "Unauthorized.",
      }),
    ]);
  });

  it("should return 500 if DEEPSEEK_API_KEY is not set", async () => {
    mocks.mockGetUser.mockResolvedValue({ data: { user: { id: "user_123" } }, error: null });
    mocks.mockMaybeSingle.mockResolvedValue({ data: { grade: "5" }, error: null });
    mocks.mockInsert.mockResolvedValue({ error: null });

    const req = new NextRequest("http://localhost/api/ai", {
      method: "POST",
      body: JSON.stringify({ prompt: "What is gravity?" }),
    });
    const res = await completionsHandler(req);
    expect(res.status).toBe(500);
    const data = (await res.json()) as { error?: string };
    expect(data.error).toBe("DeepSeek API key is not configured.");

    // Verify it logged the failure
    expect(mocks.mockInsert).toHaveBeenCalledWith([
      expect.objectContaining({
        user_id: "user_123",
        success: false,
        error_message: "DeepSeek API key is not configured.",
      }),
    ]);
  });

  it("should return DeepSeek completion response if API key is set", async () => {
    process.env.DEEPSEEK_API_KEY = "valid-key";
    process.env.IDEOGRAM_API_KEY = "valid-key";

    mocks.mockGetUser.mockResolvedValue({ data: { user: { id: "user_123" } }, error: null });
    mocks.mockMaybeSingle.mockResolvedValue({ data: { grade: "5" }, error: null });
    mocks.mockInsert.mockResolvedValue({ error: null });

    // Mock global fetch to return DeepSeek completions JSON response
    const mockFetch = vi.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify({
                text1: "Gravity is a force.",
                imagePrompt: "a ball falling down",
                text2: "It pulls objects toward each other.",
                graph: "graph TD\nA --> B",
              }),
            },
            finish_reason: "stop",
          },
        ],
        usage: { prompt_tokens: 10, completion_tokens: 20, total_tokens: 30 },
      }),
    } as any);

    const req = new NextRequest("http://localhost/api/ai", {
      method: "POST",
      body: JSON.stringify({ prompt: "What is gravity?" }),
    });
    const res = await completionsHandler(req);
    expect(res.status).toBe(200);
    const data = (await res.json()) as { text1: string; imagePrompt: string; imageUrl: string; text2: string; graph: string; text: string };
    expect(data.text1).toBe("Gravity is a force.");
    expect(data.imagePrompt).toBe("a ball falling down");
    expect(data.imageUrl).toBe("https://mock.ideogram.ai/image.png");
    expect(data.text2).toBe("It pulls objects toward each other.");
    expect(data.graph).toBe("graph TD\nA --> B");
    expect(data.text).toContain("[IMAGE_GEN: https://mock.ideogram.ai/image.png]");
    expect(mockFetch).toHaveBeenCalledWith("https://api.deepseek.com/chat/completions", expect.any(Object));

    // Verify it logged the success
    expect(mocks.mockInsert).toHaveBeenCalledWith([
      expect.objectContaining({
        user_id: "user_123",
        success: true,
        grade: "5",
        prompt: "What is gravity?",
        image_url: "https://mock.ideogram.ai/image.png",
      }),
    ]);
  });

  it("should return DeepSeek completion response with raw image prompt placeholder if Ideogram key is not set", async () => {
    process.env.DEEPSEEK_API_KEY = "valid-key";
    process.env.IDEOGRAM_API_KEY = ""; // Key is missing

    mocks.mockGetUser.mockResolvedValue({ data: { user: { id: "user_123" } }, error: null });
    mocks.mockMaybeSingle.mockResolvedValue({ data: { grade: "5" }, error: null });
    mocks.mockInsert.mockResolvedValue({ error: null });

    // Mock global fetch to return DeepSeek completions JSON response
    const mockFetch = vi.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify({
                text1: "Gravity is a force.",
                imagePrompt: "a ball falling down",
                text2: "It pulls objects toward each other.",
                graph: "graph TD\nA --> B",
              }),
            },
            finish_reason: "stop",
          },
        ],
        usage: { prompt_tokens: 10, completion_tokens: 20, total_tokens: 30 },
      }),
    } as any);

    const req = new NextRequest("http://localhost/api/ai", {
      method: "POST",
      body: JSON.stringify({ prompt: "What is gravity?" }),
    });
    const res = await completionsHandler(req);
    expect(res.status).toBe(200);
    const data = (await res.json()) as { text1: string; imagePrompt: string; imageUrl: string | null; text2: string; graph: string; text: string };
    expect(data.text1).toBe("Gravity is a force.");
    expect(data.imagePrompt).toBe("a ball falling down");
    expect(data.imageUrl).toBeNull();
    expect(data.text2).toBe("It pulls objects toward each other.");
    expect(data.graph).toBe("graph TD\nA --> B");
    expect(data.text).toContain("[IMAGE_GEN: a ball falling down]");

    // Verify it logged success but with null image_url and correct prompt placeholder
    expect(mocks.mockInsert).toHaveBeenCalledWith([
      expect.objectContaining({
        user_id: "user_123",
        success: true,
        grade: "5",
        prompt: "What is gravity?",
        image_url: null,
      }),
    ]);
  });
});
