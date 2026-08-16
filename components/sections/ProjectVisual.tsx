"use client";

import { motion, useReducedMotion } from "framer-motion";

type ProjectVisualProps = {
  slug: string;
  accent: [string, string];
};

/**
 * Abstract, hand-drawn-in-code motif for each project. Screenshots age badly
 * and lie about scale; a diagram of the actual idea does neither.
 */
export function ProjectVisual({ slug, accent }: ProjectVisualProps) {
  const reduceMotion = useReducedMotion();
  const [from, to] = accent;
  const gradientId = `grad-${slug}`;

  const common = {
    viewBox: "0 0 400 200",
    className: "h-full w-full",
    role: "presentation" as const
  };

  if (slug === "delivery-watch") {
    return (
      <svg {...common}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>

        {/* Route */}
        <path
          d="M40 150 C 110 150, 110 60, 180 60 S 250 150, 320 150 L 360 150"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1.5"
          strokeDasharray="5 6"
        />
        <motion.path
          d="M40 150 C 110 150, 110 60, 180 60 S 250 150, 320 150 L 360 150"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Checkpoints */}
        {[
          [40, 150],
          [180, 60],
          [320, 150]
        ].map(([cx, cy], index) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="12" fill={from} fillOpacity="0.12" />
            <motion.circle
              cx={cx}
              cy={cy}
              r="4.5"
              fill={index === 2 ? to : from}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.35, type: "spring", stiffness: 300 }}
            />
          </g>
        ))}

        {/* Waybill card */}
        <g opacity="0.9">
          <rect x="238" y="28" width="128" height="52" rx="10" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.14" />
          <rect x="250" y="42" width="46" height="5" rx="2.5" fill={from} fillOpacity="0.85" />
          <rect x="250" y="55" width="88" height="4" rx="2" fill="currentColor" fillOpacity="0.22" />
          <rect x="250" y="64" width="62" height="4" rx="2" fill="currentColor" fillOpacity="0.14" />
        </g>

        {/* Parcel in transit — SMIL keeps this off the main thread entirely. */}
        {!reduceMotion ? (
          <circle r="3.5" fill={to}>
            <animateMotion
              dur="5s"
              repeatCount="indefinite"
              keyPoints="0;1"
              keyTimes="0;1"
              calcMode="spline"
              keySplines="0.4 0 0.2 1"
              path="M40 150 C 110 150, 110 60, 180 60 S 250 150, 320 150 L 360 150"
            />
          </circle>
        ) : null}
      </svg>
    );
  }

  if (slug === "ecommerce-mvp") {
    return (
      <svg {...common}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>

        {/* Catalogue */}
        {[0, 1, 2].map((column) =>
          [0, 1].map((row) => {
            const index = column * 2 + row;
            return (
              <motion.rect
                key={`${column}-${row}`}
                x={34 + column * 74}
                y={38 + row * 72}
                width="62"
                height="58"
                rx="10"
                fill="currentColor"
                fillOpacity="0.05"
                stroke="currentColor"
                strokeOpacity="0.14"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
              />
            );
          })
        )}

        {/* Selected item flying to cart */}
        <motion.rect
          x={34}
          y={38}
          width="62"
          height="58"
          rx="10"
          fill={`url(#${gradientId})`}
          fillOpacity="0.85"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
        />

        {/* Cart */}
        <g transform="translate(286, 44)">
          <rect width="80" height="112" rx="12" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.14" />
          <rect x="14" y="18" width="52" height="5" rx="2.5" fill={to} fillOpacity="0.9" />
          <rect x="14" y="34" width="40" height="4" rx="2" fill="currentColor" fillOpacity="0.2" />
          <rect x="14" y="45" width="52" height="4" rx="2" fill="currentColor" fillOpacity="0.14" />
          <rect x="14" y="56" width="34" height="4" rx="2" fill="currentColor" fillOpacity="0.14" />
          <rect x="14" y="82" width="52" height="16" rx="8" fill={from} fillOpacity="0.9" />
        </g>

        <motion.circle
          cx="352"
          cy="44"
          r="10"
          fill={from}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, type: "spring", stiffness: 320 }}
        />
        <text x="352" y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
          3
        </text>
      </svg>
    );
  }

  // Generic engagement motif: layered systems converging on one output.
  return (
    <svg {...common}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>

      {[0, 1, 2].map((index) => (
        <motion.circle
          key={index}
          cx="200"
          cy="100"
          r={34 + index * 26}
          fill="none"
          stroke={index === 0 ? `url(#${gradientId})` : "currentColor"}
          strokeOpacity={index === 0 ? 1 : 0.14}
          strokeWidth={index === 0 ? 2 : 1}
          strokeDasharray={index === 0 ? undefined : "4 7"}
          initial={{ scale: 0.85, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.14, duration: 0.7 }}
        />
      ))}

      {[
        [92, 56],
        [308, 56],
        [92, 144],
        [308, 144]
      ].map(([cx, cy], index) => (
        <g key={`${cx}-${cy}`}>
          <line x1={cx} y1={cy} x2="200" y2="100" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
          <motion.circle
            cx={cx}
            cy={cy}
            r="6"
            fill={index % 2 === 0 ? from : to}
            fillOpacity="0.75"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + index * 0.1, type: "spring", stiffness: 280 }}
          />
        </g>
      ))}
    </svg>
  );
}
