import { NextResponse } from "next/server";

export const revalidate = 3600;
export const dynamic = "force-dynamic";

type YouTubeSearchItem = {
  id?: {
    videoId?: string;
  };
  snippet?: {
    title?: string;
    description?: string;
    publishedAt?: string;
    thumbnails?: {
      high?: { url?: string };
      medium?: { url?: string };
      default?: { url?: string };
    };
  };
};

export async function GET() {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const channelId = process.env.YOUTUBE_CHANNEL_ID || "UCtGm1YeKDFpiu2e_XYy1ldw";

  if (!apiKey) {
    return NextResponse.json(
      {
        videos: [],
        error: "YOUTUBE_API_KEY não configurada. Crie um arquivo .env.local na raiz do projeto."
      },
      { status: 200 }
    );
  }

  try {
    const params = new URLSearchParams({
      key: apiKey,
      channelId,
      part: "snippet",
      order: "date",
      type: "video",
      maxResults: "4"
    });

    const response = await fetch(`https://www.googleapis.com/youtube/v3/search?${params.toString()}`, {
      next: { revalidate: 3600 }
    });

    if (!response.ok) {
      const errorBody = await response.text();

      return NextResponse.json(
        {
          videos: [],
          error: `YouTube API retornou erro ${response.status}.`,
          details: errorBody.slice(0, 400)
        },
        { status: 200 }
      );
    }

    const data = await response.json();

    const videos = ((data.items || []) as YouTubeSearchItem[])
      .filter((item) => item.id?.videoId)
      .map((item) => {
        const videoId = item.id?.videoId as string;
        const snippet = item.snippet || {};

        return {
          id: videoId,
          title: snippet.title || "Vídeo do canal",
          description: snippet.description || "",
          publishedAt: snippet.publishedAt || "",
          thumbnail:
            snippet.thumbnails?.high?.url ||
            snippet.thumbnails?.medium?.url ||
            snippet.thumbnails?.default?.url ||
            "",
          url: `https://www.youtube.com/watch?v=${videoId}`
        };
      });

    return NextResponse.json({ videos, error: null });
  } catch {
    return NextResponse.json(
      {
        videos: [],
        error: "Falha inesperada ao buscar vídeos do YouTube."
      },
      { status: 200 }
    );
  }
}
