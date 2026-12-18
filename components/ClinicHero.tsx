"use client";

import { useRef, useState } from "react";
import { clinicas } from "@/lib/clinicas-copy";
import { trackEvent } from "@/lib/analytics";
import { heroBadge, heroCta, heroOutline } from "./Buttons";
import { ClinicDemoLink } from "./ClinicasTracker";

const videoUrl = "/media/clinicas.mp4";
const playIcon = (
  <svg width="17" height="17" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M5 3.5a1 1 0 0 1 1.53-.85l10.4 6.5a1 1 0 0 1 0 1.7l-10.4 6.5A1 1 0 0 1 5 16.5z" />
  </svg>
);

export function ClinicHero() {
  const video = useRef<HTMLVideoElement>(null);
  const started = useRef(false);
  const [status, setStatus] = useState<"idle" | "playing" | "paused">("idle");
  const [error, setError] = useState(false);

  function play() {
    const player = video.current;
    if (!player) return;
    player.focus({ preventScroll: true });
    const rect = player.getBoundingClientRect();
    if (rect.top < 65 || rect.bottom > window.innerHeight - 8) {
      player.scrollIntoView({ block: "center", behavior: "instant" });
    }
    void player.play().catch((reason) => {
      if (reason.name !== "AbortError") setError(true);
    });
  }

  return (
    <section className="grid items-center gap-8 pb-12 pt-5 md:grid-cols-[1.18fr_1fr] md:gap-10 md:pb-20 md:pt-8 lg:gap-16 lg:pt-12">
      <div className="text-center md:text-left">
        <p className={heroBadge}>WhatsApp Business para clínicas</p>
        <h1 className="h-display mx-auto mt-5 max-w-[22rem] text-[clamp(34px,10.5vw,40px)] text-balance md:mx-0 md:mt-6 md:max-w-xl md:text-[clamp(42px,5.5vw,70px)]">
          {clinicas.hero.title} <em className="human-italic">{clinicas.hero.emphasis}</em>
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-pretty text-[#4F5359] md:mx-0 md:text-lg">{clinicas.hero.sub}</p>
        <p className="mt-4 text-[15px] text-balance">
          <strong className="font-semibold">US$149</strong> · Sin mensualidad obligatoria
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[15px] font-medium max-sm:flex-col md:mt-7 md:justify-start">
          <button
            type="button"
            className={`${heroCta} min-w-[min(100%,16.75rem)] cursor-pointer`}
            onClick={play}
            aria-controls="clinic-video"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#1F1E1C]">{playIcon}</span>
            {status === "playing" ? "Ir al video" : status === "paused" ? "Continuar demo" : clinicas.hero.watch}
          </button>
          <ClinicDemoLink location="hero" className={heroOutline} />
        </div>
      </div>
      <figure className="min-w-0">
        <div className="relative isolate grid place-items-center overflow-hidden rounded-[2rem] border border-[#E4E6E9] bg-[#F5F6F7] px-5 py-7 sm:py-9">
          <div aria-hidden="true" className="absolute -z-10 aspect-square w-[84%] rounded-full bg-[#E4EBFE] ring-[32px] ring-[#F4F7FF]" />
          <div className="relative w-[min(100%,32svh,300px)] min-w-[min(240px,100%)] rounded-[1.65rem] bg-white shadow-[0_20px_45px_-14px_rgba(31,30,28,.28)] ring-4 ring-white">
            <video
              id="clinic-video"
              ref={video}
              className="block aspect-[9/16] w-full scroll-mt-24 scroll-mb-12 rounded-[1.65rem]"
              src={videoUrl} poster="/media/clinicas.png" width="720" height="1280"
              playsInline muted preload="none" controls={status !== "idle"} tabIndex={status === "idle" ? -1 : 0}
              aria-label="Simulación de una solicitud de cita por WhatsApp. Video sin audio."
              onPlaying={() => {
                setStatus("playing");
                setError(false);
                if (!started.current) {
                  started.current = true;
                  trackEvent("Clinic Video Started");
                }
              }}
              onPause={(event) => {
                if (!event.currentTarget.ended) setStatus("paused");
              }}
              onEnded={(event) => {
                event.currentTarget.load();
                started.current = false;
                setStatus("idle");
                trackEvent("Clinic Video Ended");
              }}
              onError={() => setError(true)}
            >
              <a href={videoUrl}>Abrir video</a>
            </video>
            {status === "idle" && !error && (
              <button
                aria-label="Reproducir ejemplo de WhatsApp"
                onClick={play} type="button"
                className="absolute inset-0 group cursor-pointer rounded-[1.65rem]"
              >
                <span className="btn-glow absolute left-1/2 top-[81%] grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-lg transition group-hover:scale-105">{playIcon}</span>
              </button>
            )}
          </div>
        </div>
        <figcaption className="mt-3 text-center text-[13px] text-[#4F5359]">
          <noscript><a href={videoUrl}>Ver el video de 27 segundos</a></noscript>
          {error && <p role="status">No se pudo reproducir el video. <a href={videoUrl} className="underline">Abrir MP4</a></p>}
          <details>
            <summary className="cursor-pointer py-1">Conversación ficticia · Leer el ejemplo</summary>
            <p className="mt-2 text-left text-sm leading-relaxed">
              El domingo a las 21:00, alguien pregunta si la clínica atiende los sábados. El asistente responde que abre de 8:00 a 13:00. La persona pide una cita para el sábado a las 10:00. El asistente avisa que recepción confirmará la hora al revisar la agenda. El lunes a las 9:00 el equipo ve la solicitud pendiente. Adrian invita a probar el asistente con una pregunta frecuente sin datos de pacientes.
            </p>
          </details>
        </figcaption>
      </figure>
    </section>
  );
}
