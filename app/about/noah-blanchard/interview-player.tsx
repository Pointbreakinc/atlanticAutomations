"use client"

import { useRef } from "react"

type Chapter = { seconds: number; time: string; title: string; summary: string }

export function InterviewPlayer({ chapters }: { chapters: Chapter[] }) {
  const player = useRef<HTMLAudioElement>(null)
  const source = "/media/rising-voices-2026-11-27.mp3"

  function playFrom(seconds: number) {
    const audio = player.current
    if (!audio) return
    audio.currentTime = seconds
    void audio.play().catch(() => audio.focus())
  }

  return (
    <>
      <audio ref={player} aria-labelledby="episode-title" className="mt-5 w-full" controls preload="none" src={source} />
      <a href={source} className="mt-4 inline-flex text-sm underline underline-offset-4">Open the MP3</a>
      <h3 className="mt-6 text-lg font-semibold">Jump to a topic</h3>
      <ul className="mt-2 divide-y divide-border">
        {chapters.map(({ seconds, time, title, summary }) => (
          <li key={seconds} className="py-2">
            <button type="button" onClick={() => playFrom(seconds)} className="min-h-11 cursor-pointer text-left font-semibold text-accent underline underline-offset-4">
              <span className="mr-2 tabular-nums">{time}</span>{title}
            </button>
            <p className="text-sm leading-relaxed text-muted-foreground">{summary}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
