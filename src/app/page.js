"use client";

import { useEffect, useRef, useState } from "react";

const videoSrc = "/rickroll.mp4";
const gifUrl = "/Untitled%20design.gif";
const sideGifUrl = "/tungtungsahur.gif";
const messageText = "U got rickrolled!";

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showCornerGif, setShowCornerGif] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showSideGifs, setShowSideGifs] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!isPlaying) {
      setShowCornerGif(false);
      setShowMessage(false);
      setShowSideGifs(false);
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setShowCornerGif(true);
    }, 1000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [isPlaying]);

  useEffect(() => {
    if (!showCornerGif) {
      setShowMessage(false);
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setShowMessage(true);
    }, 3000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [showCornerGif]);

  useEffect(() => {
    if (!showMessage) {
      setShowSideGifs(false);
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setShowSideGifs(true);
    }, 1200);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [showMessage]);

  useEffect(() => {
    if (!isPlaying || !videoRef.current) {
      return;
    }

    videoRef.current.play().catch(() => {});
  }, [isPlaying]);

  function handlePlay() {
    setIsPlaying(true);
  }

  return (
    <main className="relative flex flex-1 items-center justify-center bg-white px-4 py-8 sm:px-6">
      <div className="w-full max-w-5xl">
        <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-950 shadow-[0_32px_90px_rgba(0,0,0,0.18)]">
          <div className="aspect-video w-full">
            {isPlaying ? (
              <video
                ref={videoRef}
                className="h-full w-full"
                controls
                autoPlay
                playsInline
                preload="metadata"
              >
                <source src={videoSrc} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <button
                type="button"
                onClick={handlePlay}
                className="group flex h-full w-full items-center justify-center bg-black transition hover:bg-neutral-900"
                aria-label="Play video"
              >
                <span className="flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-red-600 shadow-lg shadow-red-900/40 transition group-hover:scale-105 group-hover:bg-red-500">
                  <span className="ml-1 h-0 w-0 border-y-[14px] border-y-transparent border-l-[22px] border-l-white" />
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      <img
        src={sideGifUrl}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-1/2 z-10 w-20 -translate-y-1/2 select-none transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-28 md:w-36 lg:w-44 ${
          showSideGifs
            ? "translate-x-0 opacity-100"
            : "-translate-x-[35%] scale-75 opacity-0"
        }`}
      />
      <img
        src={sideGifUrl}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none fixed right-0 top-1/2 z-10 w-20 -translate-y-1/2 select-none transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-28 md:w-36 lg:w-44 ${
          showSideGifs
            ? "translate-x-0 opacity-100"
            : "translate-x-[35%] scale-75 opacity-0"
        }`}
      />

      <div className="pointer-events-none fixed bottom-4 left-4 z-20 sm:bottom-6 sm:left-6">
        <div className="relative flex flex-col items-start">
          <div
            className={`relative mb-4 max-w-[280px] rounded-[28px] border border-neutral-200 bg-white px-5 py-4 text-base font-semibold leading-6 text-neutral-900 shadow-[0_18px_40px_rgba(0,0,0,0.14)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:max-w-[320px] sm:text-lg ${
              showMessage
                ? "translate-y-0 opacity-100 delay-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <p className={`message-reveal ${showMessage ? "is-visible" : ""}`}>
              {messageText}
            </p>
            <span className="absolute -bottom-[10px] left-7 h-5 w-5 rotate-45 border-b border-r border-neutral-200 bg-white" />
          </div>

          <img
            src={gifUrl}
            alt=""
            aria-hidden="true"
            className={`w-28 select-none sm:w-36 md:w-44 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              showCornerGif
                ? "translate-y-0 opacity-100"
                : "translate-y-24 opacity-0"
            }`}
          />
        </div>
      </div>
    </main>
  );
}
