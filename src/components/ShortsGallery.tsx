'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play, Film, ExternalLink, BookOpen, Sparkles, X } from 'lucide-react';
import { BRAND_INFO } from '@/data';

interface ShortsItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  youtubeUrl: string;
  embedId: string;
  blogUrl: string;
  thumbnail: string;
  badge: string;
}

const FEATURED_SHORTS: ShortsItem = {
  id: '261230-applemango-value',
  title: '망고 1박스 값으로 평생 따 먹는 나무?! 제주 황금낭 애플망고나무 화분',
  subtitle: '한 알에 2~3만 원 하는 생과 대신, 매년 꽃과 붉은 열매의 기쁨을 선물하는 정품 어윈(Irwin) 접목묘 이야기',
  date: '2026.12.30',
  youtubeUrl: 'https://youtube.com/shorts/mZTEa_iBK_k?si=S4h1ySsaOy6yxxW_',
  embedId: 'mZTEa_iBK_k',
  blogUrl: 'https://blog.naver.com/csjeju/224536493922',
  thumbnail: '/images/shorts_thumb_261230_applemango_value.jpg',
  badge: 'NEW · 26.12.30',
};

const ARCHIVE_SHORTS: ShortsItem[] = [
  {
    id: '261223-new-year-goldennang',
    title: "2027년 새해, 거실에 '황금낭'을 들이면 복이 들어오는 이유!",
    subtitle: '사계절 푸르고 황금빛 열매가 열리는 살아있는 제주 감귤나무·애플망고나무 선물',
    date: '2026.12.23',
    youtubeUrl: 'https://youtube.com/shorts/vQX7Bz2eqvU',
    embedId: 'vQX7Bz2eqvU',
    blogUrl: 'https://blog.naver.com/csjeju/224528644540',
    thumbnail: '/images/shorts_thumb_261223_newyear.jpg',
    badge: '26.12.23',
  },
  {
    id: '261216-applemango-history',
    title: '제주 애플망고 30년 역사, 그 중심엔 서귀포 황금낭!',
    subtitle: '1990년대 초 서귀포에서 시작된 플로리다 어윈(Irwin) 품종의 기적과 집에서도 키우는 애플망고 이야기',
    date: '2026.12.16',
    youtubeUrl: 'https://youtube.com/shorts/Gpq2x_TLBes?si=Jcw5UmIcddopTCbh',
    embedId: 'Gpq2x_TLBes',
    blogUrl: 'https://blog.naver.com/csjeju/224518882634',
    thumbnail: '/images/shorts_thumb_261216_applemango.jpg',
    badge: '26.12.16',
  },
];

export default function ShortsGallery() {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <section id="shorts-gallery" className="py-20 bg-stone-900 text-white border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold mb-3 border border-amber-400/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>GOLDEN NANG SHORTS &amp; STORY</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              영상으로 만나는 제주 황금낭 이야기
            </h2>
            <p className="text-sm sm:text-base text-stone-300 mt-1">
              서귀포 토평동 농원의 생생한 스토리와 애플망고·감귤 재배 노하우를 40초 쇼츠로 확인하세요.
            </p>
          </div>

          <a
            href={BRAND_INFO.links.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold transition-colors self-start md:self-auto"
          >
            <Film className="w-4 h-4" />
            <span>황금낭 유튜브 채널 바로가기</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Featured Shorts Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-stone-800/70 border border-stone-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl">
          {/* 9:16 Thumbnail / Player */}
          <div className="lg:col-span-4 flex justify-center">
            <button
              type="button"
              onClick={() => setPlayingId(FEATURED_SHORTS.embedId)}
              aria-label="유튜브 쇼츠 재생하기"
              className="group relative w-full max-w-[270px] aspect-[9/16] rounded-2xl overflow-hidden border-2 border-amber-400/50 shadow-xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <Image
                src={FEATURED_SHORTS.thumbnail}
                alt={FEATURED_SHORTS.title}
                fill
                sizes="(max-width: 768px) 270px, 270px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-amber-500 text-stone-950 text-[11px] font-extrabold shadow">
                {FEATURED_SHORTS.badge}
              </span>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-red-600/95 group-hover:bg-red-500 flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-7 h-7 text-white fill-white ml-1" />
                </div>
              </div>
              <div className="absolute bottom-3 inset-x-3 text-left">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-200">
                  <Film className="w-3.5 h-3.5 text-red-400" />
                  클릭하여 쇼츠 바로 보기
                </span>
              </div>
            </button>
          </div>

          {/* Story Details & Links */}
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 bg-emerald-500/15 px-3 py-1 rounded-full border border-emerald-400/25">
              <span>농업회사법인 황금낭 · 제주 서귀포시 토평동</span>
              <span>|</span>
              <span>{FEATURED_SHORTS.date}</span>
            </div>

            <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-snug">
              {FEATURED_SHORTS.title}
            </h3>

            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              {FEATURED_SHORTS.subtitle}
              <br />
              거실 햇빛만 잘 들면 사계절 푸르게 자라며, 집들이·개업·승진 선물로도 사랑받는 제주 서귀포 직송 애플망고나무를 만나보세요.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={FEATURED_SHORTS.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-sm transition-colors shadow-lg"
              >
                <Film className="w-4 h-4" />
                <span>유튜브 쇼츠에서 보기</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={FEATURED_SHORTS.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm transition-colors shadow-lg"
              >
                <BookOpen className="w-4 h-4" />
                <span>네이버 블로그 상세 스토리</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="pt-3 border-t border-stone-700/80 text-xs sm:text-sm text-stone-400 flex flex-wrap gap-x-5 gap-y-1">
              <span>📞 대표상담: <strong className="text-amber-300">1588-6709</strong></span>
              <span>📱 직통모바일: <strong className="text-amber-300">010-2690-5574</strong></span>
            </div>
          </div>
        </div>

        {/* Previous Shorts Archive */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARCHIVE_SHORTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row gap-5 items-center bg-stone-800/50 border border-stone-700/70 rounded-2xl p-5 hover:border-amber-500/40 transition-colors"
            >
              <button
                type="button"
                onClick={() => setPlayingId(item.embedId)}
                aria-label={`${item.title} 재생`}
                className="group relative w-32 shrink-0 aspect-[9/16] rounded-xl overflow-hidden border border-stone-600 cursor-pointer"
              >
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  sizes="128px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-red-600/90 flex items-center justify-center shadow-lg">
                    <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                  </div>
                </div>
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-stone-950/80 text-amber-300 text-[10px] font-bold">
                  {item.badge}
                </span>
              </button>

              <div className="flex-1 space-y-2.5 text-center sm:text-left">
                <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-stone-400 line-clamp-2">
                  {item.subtitle}
                </p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
                  <a
                    href={item.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-700 hover:bg-stone-600 text-amber-300 text-xs font-bold transition-colors"
                  >
                    <Film className="w-3.5 h-3.5" />
                    <span>쇼츠 보기</span>
                  </a>
                  <a
                    href={item.blogUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-700 hover:bg-stone-600 text-emerald-300 text-xs font-bold transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>블로그 글</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inline Shorts Modal */}
      {playingId && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPlayingId(null)}
        >
          <div
            className="relative w-full max-w-[360px] aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl border border-stone-700"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPlayingId(null)}
              aria-label="닫기"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${playingId}?autoplay=1`}
              title={FEATURED_SHORTS.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </section>
  );
}
