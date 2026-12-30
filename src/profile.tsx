"use client";

import { ArrowDown } from "lucide-react";
import { Heading, SourceLink } from "@rabbi-kit/react";
import { campusFilm, edition } from "./edition";
import { Bookmark } from "./art";
import { Study } from "./study";
import { Workbench } from "./workbench";

export function Profile({
  night,
  toggle,
  openFilm,
}: {
  night: boolean;
  toggle: () => void;
  openFilm: () => void;
}) {
  return (
    <main>
      <div className="scene">
        <div className="intro">
          <h1>
            <Heading edition={edition} />
          </h1>
          <p>ראש בית המדרש במכון לב, ירושלים</p>
          <a className="enter" href="#desk">
            משולחן הרב <ArrowDown size={21} aria-hidden />
          </a>
        </div>
        <div className="room">
          <Study profile />

          <SourceLink item={campusFilm} open={openFilm} className="campus-link">
            <span className="visually-hidden">סרטון בית המדרש במכון לב</span>
          </SourceLink>

          <button
            className="switch"
            aria-label={night ? "כיבוי המנורה" : "הדלקת המנורה"}
            title={night ? "כיבוי המנורה" : "הדלקת המנורה"}
            onClick={toggle}
          />
        </div>
      </div>
      <section className="crossing" id="desk" aria-label="משולחן הרב">
        <Bookmark />
        <Workbench />
      </section>
    </main>
  );
}
