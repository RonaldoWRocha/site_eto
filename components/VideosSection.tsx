"use client";

import { ArrowUpRight, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal } from "./Reveal";

const youtubeChannelUrl = "https://www.youtube.com/channel/UCtGm1YeKDFpiu2e_XYy1ldw";

type YouTubeVideo = {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnail: string;
  url: string;
};

const fallbackVideos: YouTubeVideo[] = [
  {
    id: "fallback-1",
    title: "Quando até pegar um café fica pesado demais",
    description: "Vídeo do canal ÉTO.",
    publishedAt: "2026-07-05T00:00:00Z",
    thumbnail: "",
    url: youtubeChannelUrl
  },
  {
    id: "fallback-2",
    title: "Por que levantar mesmo sem vontade?",
    description: "Vídeo do canal ÉTO.",
    publishedAt: "2026-07-04T00:00:00Z",
    thumbnail: "",
    url: youtubeChannelUrl
  },
  {
    id: "fallback-3",
    title: "Eles tiraram o fim das redes sociais",
    description: "Vídeo do canal ÉTO.",
    publishedAt: "2026-07-03T00:00:00Z",
    thumbnail: "",
    url: youtubeChannelUrl
  },
  {
    id: "fallback-4",
    title: "Você não consegue mais ficar em silêncio",
    description: "Vídeo do canal ÉTO.",
    publishedAt: "2026-07-02T00:00:00Z",
    thumbnail: "",
    url: youtubeChannelUrl
  }
];

function formatDate(date: string) {
  if (!date) return "";
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(date));
}

export function VideosSection() {
  const [videos, setVideos] = useState<YouTubeVideo[]>(fallbackVideos);
  const [usingFallback, setUsingFallback] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadVideos() {
      try {
        const response = await fetch("/api/youtube");
        const data = await response.json();

        if (active && Array.isArray(data.videos) && data.videos.length > 0) {
          setVideos(data.videos);
          setUsingFallback(false);
        }
      } catch {
        if (active) {
          setUsingFallback(true);
        }
      }
    }

    loadVideos();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="youtube" className="section-border py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-5 text-techBlue">YouTube</p>
            <h2 className="font-serif-display text-4xl leading-tight text-ivory sm:text-5xl xl:text-6xl">
              Últimos vídeos do canal
            </h2>
            <p className="mt-5 text-base leading-8 text-muted">
              Os quatro vídeos mais recentes do canal ÉTO aparecem automaticamente aqui, mantendo o
              portfólio conectado com o conteúdo mais novo.
            </p>
          </div>
          <a href={youtubeChannelUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-techBlue transition hover:text-ivory">
            Ver canal completo <ArrowUpRight size={16} />
          </a>
        </Reveal>

        <div className="mt-9 rounded-[1.25rem] border border-white/8 bg-[linear-gradient(180deg,rgba(7,13,24,0.98),rgba(4,6,10,0.96))] p-4 shadow-soft sm:mt-10 sm:rounded-[2rem] sm:p-8">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="rounded-full border border-techBlue/30 bg-techBlue/10 px-3 py-1 text-techBlue">
              Integração YouTube ativa
            </span>
            <span>{usingFallback ? "Usando cards de reserva. Verifique o .env.local se os vídeos reais não aparecerem." : "Atualizado automaticamente pela API do YouTube"}</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {videos.map((video, index) => (
              <Reveal key={video.id} delay={index * 0.04}>
                <a
                  href={video.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group block overflow-hidden rounded-2xl border border-white/8 bg-white/[0.025] transition duration-300 hover:-translate-y-1 hover:border-techBlue/35"
                >
                  <div className="relative aspect-video overflow-hidden bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.22),transparent_28%),linear-gradient(135deg,#0b1020,#05070d)]">
                    {video.thumbnail ? (
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="h-full w-full object-cover opacity-88 transition duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(88,133,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(88,133,255,0.10)_1px,transparent_1px)] [background-size:28px_28px]" />
                    )}

                    <span className="absolute left-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-black/45 text-white backdrop-blur-md">
                      <Play size={18} fill="currentColor" />
                    </span>
                  </div>

                  <div className="p-4">
                    <p className="line-clamp-2 text-sm font-semibold leading-6 text-ivory">{video.title}</p>
                    <p className="mt-2 text-xs text-muted">{formatDate(video.publishedAt)}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
