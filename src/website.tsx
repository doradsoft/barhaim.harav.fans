"use client";

import { Site } from "@rabbi-kit/react";
import { Seal } from "./art";
import { edition } from "./catalog";
import { Profile } from "./profile";

export function Website() {
  return (
    <Site
      edition={edition}
      defaultNight={true}
      links={
        <>
          <a href="#top">ראשי</a>
          <a href="#desk">משולחן הרב</a>
          <a href="#library">שיעורים ומאמרים</a>
          <a href="#about">על הרב</a>
        </>
      }
      signature={
        <>
          <Seal />
          {edition.book}
        </>
      }
    >
      {({ open, night, toggle }) => (
        <Profile edition={edition} open={open} night={night} toggle={toggle} />
      )}
    </Site>
  );
}
