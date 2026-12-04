"use client";
// Inline Tally form, following Tally's React embed example
// (developers.tally.so/widgets/examples/react). The iframe starts without a
// src; Tally's embed.js fills it in and resizes it to fit the form.
import { useEffect } from "react";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

const widgetScriptSrc = "https://tally.so/widgets/embed.js";

// If embed.js fails to load, point the iframes at the form directly so the
// form still appears, at its fixed starting height.
const loadEmbeds = () => {
  if (window.Tally) {
    window.Tally.loadEmbeds();
    return;
  }
  document
    .querySelectorAll<HTMLIFrameElement>("iframe[data-tally-src]:not([src])")
    .forEach((iframe) => {
      if (iframe.dataset.tallySrc) iframe.src = iframe.dataset.tallySrc;
    });
};

interface TallyEmbedProps {
  formId: string;
  title: string;
}

const TallyEmbed: React.FC<TallyEmbedProps> = ({ formId, title }) => {
  useEffect(() => {
    if (window.Tally) {
      loadEmbeds();
      return;
    }
    if (document.querySelector(`script[src="${widgetScriptSrc}"]`) === null) {
      const script = document.createElement("script");
      script.src = widgetScriptSrc;
      script.onload = loadEmbeds;
      script.onerror = loadEmbeds;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <iframe
      data-tally-src={`https://tally.so/embed/${formId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`}
      loading="lazy"
      width="100%"
      height="400"
      frameBorder={0}
      marginHeight={0}
      marginWidth={0}
      title={title}
    />
  );
};

export default TallyEmbed;
