"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { api } from "../lib/api";
import { InstagramLogo } from "./BrandLogos";
import { trackInstagramClick } from "../lib/tracking";

const PROFILE = "https://www.instagram.com/avayaudyog/";

/** The link to our Instagram, with the latest posts under it once they load.
    Without posts (not connected, or Instagram is down) the link stands alone. */
export default function InstagramStrip({ location }) {
  const ref = useRef(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (!ref.current || !("IntersectionObserver" in window)) return undefined;
    let cancelled = false;
    // Asked for only when the visitor is getting close.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        api
          .getInstagramPosts()
          .then((list) => !cancelled && Array.isArray(list) && setPosts(list.slice(0, 6)))
          .catch(() => {});
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(ref.current);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  const open = { target: "_blank", rel: "noopener noreferrer", onClick: () => trackInstagramClick(location) };

  return (
    <div ref={ref} className="mt-8">
      <a
        href={PROFILE}
        {...open}
        className="group flex items-center gap-4 border border-ink/20 bg-white p-4 transition-colors duration-500 hover:border-ink hover:bg-ink sm:gap-6 sm:p-6"
      >
        <InstagramLogo className="h-14 w-14 shrink-0 sm:h-16 sm:w-16" />
        <span className="min-w-0 flex-1">
          <span className="block font-display text-[1.15rem] leading-snug tracking-[-0.01em] text-ink transition-colors duration-500 group-hover:text-white sm:text-[1.5rem]">
            Follow our latest work on Instagram
          </span>
          <span className="mt-1 block text-[0.98rem] text-ink-soft transition-colors duration-500 group-hover:text-white/85">@avayaudyog</span>
        </span>
        <ArrowRight
          size={24}
          strokeWidth={1.4}
          aria-hidden="true"
          className="shrink-0 text-ink transition-[transform,color] duration-500 ease-smooth group-hover:translate-x-1.5 group-hover:text-white"
        />
      </a>

      {posts.length > 0 && (
        <ul
          aria-label="Latest Instagram posts"
          className="no-scrollbar posts-in -mx-5 mt-3 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-6 lg:px-0"
        >
          {posts.map(({ id, image, isVideo, caption, permalink }) => (
            <li key={id} className="w-[42vw] max-w-[13rem] shrink-0 snap-start lg:w-auto">
              <a
                href={permalink}
                {...open}
                aria-label={`${caption || (isVideo ? "Reel" : "Post")} (opens Instagram)`}
                className="group relative block aspect-[4/5] overflow-hidden bg-sage-100"
              >
                {/* Instagram's own servers size these; there is no smaller copy to offer. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setPosts((list) => list.filter((post) => post.id !== id))}
                  className="h-full w-full object-cover transition-transform duration-1000 ease-smooth group-hover:scale-105"
                />
                {isVideo && (
                  <span className="clear-blur absolute right-2 top-2 flex h-9 w-9 items-center justify-center">
                    <Play size={15} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                )}
                {caption && (
                  <span
                    aria-hidden="true"
                    className="clear-blur is-firm absolute inset-x-0 bottom-0 translate-y-full p-3 text-[0.88rem] leading-snug transition-transform duration-500 ease-smooth group-hover:translate-y-0 group-focus-visible:translate-y-0"
                  >
                    <span className="line-clamp-2">{caption}</span>
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
