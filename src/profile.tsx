"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Play } from "lucide-react";
import { Heading, SourceLink, type Actions } from "@rabbi-kit/react";
import type { Edition } from "./catalog";
import { Bookmark } from "./art";
import { Study } from "./study";
import { Workbench } from "./workbench";
import { Woodcut } from "./woodcuts";

type Props = { edition: Edition } & Actions;
type SceneProps = { edition: Edition; night: boolean; toggle: () => void };

function Scene({ edition, night, toggle, open }: SceneProps & Actions) {
  return (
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
        {edition.campusFilm && (
          <SourceLink
            item={edition.campusFilm}
            open={open}
            className="campus-link"
          >
            <span className="visually-hidden">סרטון בית המדרש במכון לב</span>
          </SourceLink>
        )}
        <button
          className="switch"
          aria-label={night ? "כיבוי המנורה" : "הדלקת המנורה"}
          title={night ? "כיבוי המנורה" : "הדלקת המנורה"}
          onClick={toggle}
        />
        <button
          className="scene-link book-link"
          onClick={() =>
            open(
              edition.rabbi.resources.find(
                (r) => r.id === edition.features[0],
              )!,
            )
          }
          aria-haspopup="dialog"
          title="לקריאה מתוך הגיון לבב"
          aria-label="לקריאה מתוך הגיון לבב"
        />
      </div>
    </div>
  );
}

function resource(edition: Edition, id: string) {
  const item = edition.rabbi.resources.find((item) => item.id === id);
  if (!item) throw new Error(`Missing resource: ${id}`);
  return item;
}

function Desk({ edition, open }: Props) {
  const item = resource(edition, edition.features[0]);
  return (
    <section className="crossing" id="desk">
      <Bookmark />
      <Workbench />
      <article className="folio">
        <p className="running-head">
          {edition.book} &nbsp; / &nbsp; {edition.reflection?.reference}
        </p>
        <h2>{item.title}</h2>
        <p>{edition.reflection?.text}</p>
        <SourceLink item={item} open={open} className="byline">
          לסקירת הספר מאת הרב יואל קטן ↗
        </SourceLink>
      </article>
    </section>
  );
}

function StudyReader({ edition, open }: Props) {
  const [{ chapter, direction }, turn] = useState({ chapter: 0, direction: 0 });
  const start = useRef<{ x: number; y: number } | null>(null);
  const chapters = edition.chapters ?? [];
  const last = chapters.length;
  useEffect(() => {
    let frame = 0;
    const readAnchor = () => {
      cancelAnimationFrame(frame);
      if (location.hash === "#about") turn({ chapter: last, direction: 0 });
      if (location.hash === "#library") turn({ chapter: 0, direction: 0 });
      // The last spread can grow after hydration on narrow screens.
      if (location.hash === "#about")
        frame = requestAnimationFrame(() =>
          document.getElementById("about")?.scrollIntoView(),
        );
    };
    readAnchor();
    window.addEventListener("hashchange", readAnchor);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", readAnchor);
    };
  }, [last]);
  const titles = [...chapters.map((ch) => ch.title), "על הרב"];
  const destination = (by: number) =>
    (chapter + by + titles.length) % titles.length;
  const move = (by: number) => {
    const next = destination(by);
    turn({ chapter: next, direction: Math.sign(by) });
    if (next === last || location.hash === "#about")
      history.replaceState(
        history.state,
        "",
        next === last ? "#about" : "#library",
      );
  };
  return (
    <section
      id="library"
      className="study-reader"
      aria-label="שיעורים ומאמרים"
      onKeyDown={(e) => {
        if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          const by = e.key === "ArrowLeft" ? 1 : -1;
          e.currentTarget
            .querySelectorAll<HTMLButtonElement>(".ribbons button")
            [destination(by)]?.focus({ preventScroll: true });
          move(by);
        }
      }}
    >
      <span className="endpaper-anchor" id="about" aria-hidden />
      <div className="page-turns">
        <button onClick={() => move(-1)}>
          <ArrowRight aria-hidden />
          הקודם
        </button>
        <h2>שיעורים ומאמרים</h2>
        <button onClick={() => move(1)}>
          הבא
          <ArrowLeft aria-hidden />
        </button>
      </div>
      <div className="binding">
        <div className="ribbons" role="group" aria-label="פרקים">
          {titles.map((title, i) => (
            <button
              key={title}
              onClick={() => move(i - chapter)}
              aria-controls="leaves"
              aria-pressed={chapter === i}
            >
              {title}
            </button>
          ))}
        </div>
        <div
          id="leaves"
          aria-live="polite"
          data-direction={direction}
          onTouchStart={(e) => {
            const finger = e.touches[0];
            start.current =
              e.touches.length === 1
                ? { x: finger.clientX, y: finger.clientY }
                : null;
          }}
          onTouchEnd={(e) => {
            if (!start.current) return;
            const finger = e.changedTouches[0];
            const dx = finger.clientX - start.current.x,
              dy = finger.clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.6))
              move(dx > 0 ? 1 : -1);
          }}
        >
          {chapters.map(({ title, pages }, i) => (
            <div className="leaves" key={title} hidden={chapter !== i}>
              {pages.map((id, j) => {
                const item = resource(edition, id);
                const watch = item.format === "watch";
                return (
                  <SourceLink item={item} open={open} className="leaf" key={id}>
                    <span className="rubric">
                      {watch ? "שיחות למועדים" : "חידושי תורה"}
                      <b>{"אבגדהוזח"[2 * i + j]}</b>
                    </span>
                    <Woodcut id={id} />
                    <span className="tractate">{item.reference}</span>
                    <h3>{item.title}</h3>
                    {item.question && (
                      <p className="inquiry">{item.question}</p>
                    )}
                    <span className="leaf-link">
                      {watch ? (
                        <>
                          <Play size={15} fill="currentColor" aria-hidden />
                          לצפייה בשיחה
                        </>
                      ) : (
                        <>{item.context} ↗</>
                      )}
                    </span>
                  </SourceLink>
                );
              })}
            </div>
          ))}
          <Endpapers edition={edition} open={open} hidden={chapter !== last} />
        </div>
      </div>
      <a href="#top" className="return">
        לראש העמוד ↑
      </a>
    </section>
  );
}

function Endpapers({ edition, open, hidden }: Props & { hidden: boolean }) {
  return (
    <div className="leaves endpapers" hidden={hidden}>
      <article className="leaf graduation">
        <span className="rubric">
          מכון לב<b>ט</b>
        </span>
        <h3>{edition.rabbi.name}</h3>
        <p>
          יותר מארבעים וחמש שנה עמד הרב בר חיים בראש בית המדרש במכון לב
          בירושלים. מתלמידיו צמחו תלמידי חכמים שעוסקים בהנדסה ובמדע.
        </p>
        <p>כמה פעמים בשנה היה הרב שב ומלמד גם את בוגרי המכון.</p>
        <div className="references">
          {edition.campusFilm && (
            <SourceLink item={edition.campusFilm} open={open}>
              <Play size={14} fill="currentColor" aria-hidden />
              בית המדרש
            </SourceLink>
          )}
          <a
            href="https://www.jct.ac.il/media/1267/perspective15.pdf#page=3"
            target="_blank"
            rel="noreferrer"
          >
            מדברי נשיא המכון ↗
          </a>
        </div>
      </article>
      <article className="leaf dedication">
        <span className="rubric">
          ספרי הרב<b>י</b>
        </span>
        <h3>מאורות נתן</h3>
        <div className="subtitle">עיוני סוגיות ובירורי הלכה</div>
        <div className="imprint">ירושלים, תשע״ה</div>
        <PrinterMark />
        <p>
          לקראת פרישתו כינס הרב בספר את חידושיו בגמרא ובהלכה כדי להשאיר מתורתו
          בידי תלמידיו ובני משפחתו. את עיוניו בפרשות ובמועדים כינס בספרי ״הגיון
          לבב״.
        </p>
        <div className="references">
          <a href={edition.bioHref} target="_blank" rel="noreferrer">
            על הספר ב״המעין״ ↗
          </a>
        </div>
      </article>
    </div>
  );
}

function PrinterMark() {
  return (
    <svg
      viewBox="0 0 164 26"
      aria-hidden="true"
      className="printer-mark"
      fill="currentColor"
    >
      {[1, -1].map((side) => (
        <g key={side} transform={`translate(82 13) scale(${side} 1)`}>
          <path d="M8 0Q29-11 36-3T79 0Q47 8 36 0T8 0M11 1Q24 0 31 9Q17 8 11 1M6-2Q12-12 25-11L6-2M41-3q13-10 21-3Q49-2 41-3" />
          <path d="m0-8 6 8-6 8z" />
        </g>
      ))}
    </svg>
  );
}

export function Profile({
  edition,
  open,
  toggle,
  night,
}: SceneProps & Actions) {
  return (
    <main>
      <Scene edition={edition} toggle={toggle} night={night} open={open} />
      <Desk edition={edition} open={open} />
      <StudyReader edition={edition} open={open} />
    </main>
  );
}
