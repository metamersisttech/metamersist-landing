/**
 * Grounded-retrieval architecture diagram — WEBSITE_BLUEPRINT_V1.md §6 §06.
 *
 * The single most credible mark available to this site is the *redaction
 * boundary*: an explicitly drawn, explicitly labelled line showing that
 * personal identifiers are replaced before anything crosses to a model.
 * It is drawn here as a real line, not implied.
 *
 * Monochrome plus one accent, monospace labels, no shadows, no glow.
 * Everything inherits `currentColor` or the theme tokens, so it is correct in
 * both light and dark. Reusable on /technology.
 */
export function GroundedRetrievalDiagram({
  className = "",
}: {
  className?: string;
}) {
  const stages = [
    "Query rewrite",
    "Retrieval over corpus",
    "Synthesis",
    "Cited draft",
  ];

  return (
    <figure className={className}>
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 900 260"
          role="img"
          aria-labelledby="retrieval-diagram-title retrieval-diagram-desc"
          className="h-auto w-full min-w-[640px] text-ink"
        >
          <title id="retrieval-diagram-title">
            How a grounded, cited draft is produced
          </title>
          <desc id="retrieval-diagram-desc">
            Case facts enter on the left. They cross a labelled redaction
            boundary where personal identifiers are replaced with placeholder
            tokens on our server. Only after that boundary do the four
            processing stages run: query rewrite, retrieval over the corpus,
            synthesis, and a cited draft.
          </desc>

          <defs>
            <marker
              id="rd-arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
            </marker>
          </defs>

          {/* Input */}
          <g>
            <rect
              x="8"
              y="96"
              width="150"
              height="56"
              rx="3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.45"
            />
            <text
              x="83"
              y="130"
              textAnchor="middle"
              className="fill-current font-mono"
              fontSize="13"
            >
              Case facts
            </text>
          </g>

          <line
            x1="158"
            y1="124"
            x2="222"
            y2="124"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.45"
            markerEnd="url(#rd-arrow)"
          />

          {/* The redaction boundary — the point of the whole diagram. */}
          <g className="text-accent">
            <line
              x1="240"
              y1="24"
              x2="240"
              y2="228"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
            <text
              x="248"
              y="40"
              className="fill-current font-mono"
              fontSize="12"
              letterSpacing="0.06em"
            >
              REDACTION BOUNDARY
            </text>
            <text
              x="248"
              y="58"
              className="fill-current font-mono"
              fontSize="11"
              opacity="0.75"
            >
              identifiers &rarr; placeholder tokens, server-side
            </text>
          </g>

          <line
            x1="240"
            y1="124"
            x2="300"
            y2="124"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.45"
            markerEnd="url(#rd-arrow)"
          />

          {/* Four stages */}
          {stages.map((stage, index) => {
            const x = 312 + index * 148;
            return (
              <g key={stage}>
                <rect
                  x={x}
                  y="96"
                  width="132"
                  height="56"
                  rx="3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.45"
                />
                <text
                  x={x + 66}
                  y="120"
                  textAnchor="middle"
                  className="fill-current font-mono"
                  fontSize="11.5"
                >
                  {stage.split(" ")[0]}
                </text>
                <text
                  x={x + 66}
                  y="136"
                  textAnchor="middle"
                  className="fill-current font-mono"
                  fontSize="11.5"
                  opacity="0.7"
                >
                  {stage.split(" ").slice(1).join(" ")}
                </text>
                {index < stages.length - 1 ? (
                  <line
                    x1={x + 132}
                    y1="124"
                    x2={x + 144}
                    y2="124"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.45"
                    markerEnd="url(#rd-arrow)"
                  />
                ) : null}
              </g>
            );
          })}

          {/* Corpus, feeding retrieval */}
          <g>
            <rect
              x="460"
              y="196"
              width="132"
              height="40"
              rx="3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.3"
            />
            <text
              x="526"
              y="221"
              textAnchor="middle"
              className="fill-current font-mono"
              fontSize="11"
              opacity="0.7"
            >
              Indian legal corpus
            </text>
            <line
              x1="526"
              y1="196"
              x2="526"
              y2="154"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.3"
              markerEnd="url(#rd-arrow)"
            />
          </g>
        </svg>
      </div>
      <figcaption className="mt-4 text-sm text-ink-muted">
        Personal identifiers never cross the boundary. Everything to its right
        works on placeholder tokens.
      </figcaption>
    </figure>
  );
}
