"use client";

import { useRef, useState } from "react";
import { Moon, Sun, X } from "lucide-react";
import { Video } from "@rabbi-kit/react";
import { Seal } from "./art";
import { campusFilm, edition } from "./edition";
import { Profile } from "./profile";

export function Website() {
  const [night, setNight] = useState(true);
  const [playing, setPlaying] = useState(false);
  const film = useRef<HTMLDialogElement>(null);
  const toggle = () => setNight((current) => !current);
  const light = night ? "תאורת יום" : "תאורת לילה";
  const openFilm = () => {
    film.current?.showModal();
    setPlaying(true);
  };

  return (
    <div
      className="rk site"
      dir="rtl"
      data-theme={edition.theme}
      data-night={night}
      id="top"
    >
      <header className="mast">
        <a href="#top" className="signature" aria-label={edition.book}>
          <Seal />
          {edition.book}
        </a>
        <nav aria-label="ראשי">
          <a href="#top">ראשי</a>
          <a href="#desk">משולחן הרב</a>
        </nav>
        <div className="tools">
          <button aria-label={light} title={light} onClick={toggle}>
            {night ? <Sun /> : <Moon />}
          </button>
        </div>
      </header>
      <Profile night={night} toggle={toggle} openFilm={openFilm} />
      <dialog
        ref={film}
        className="rk-sheet"
        aria-label={campusFilm.title}
        onClose={() => setPlaying(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="rk-sheet-body">
          <button
            className="rk-close"
            aria-label="סגירה"
            onClick={() => film.current?.close()}
          >
            <X />
          </button>
          {playing && <Video item={campusFilm} />}
        </div>
      </dialog>
    </div>
  );
}
