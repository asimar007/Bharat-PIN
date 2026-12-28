import { motion as Motion } from "motion/react";
import type { LatLng } from "@/types";
import { projectToWorldDots, WORLD_DOTS_SIZE } from "@/utils/projectToWorldDots";

type Point = { x: number; y: number };

const LINE_COLOR = "#0098f2";

export default function WorldMap({
  dots,
}: {
  dots: { start: LatLng; end: LatLng }[];
}) {
  const createCurvedPath = (start: Point, end: Point) => {
    const midX = (start.x + end.x) / 2;
    const midY = Math.min(start.y, end.y) - 50;
    return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
  };

  return (
    <div className="w-full aspect-[2/1] bg-transparent rounded-lg relative font-sans">
      <img
        // Pre-rendered once with dotted-map ({ height: 100, grid: "diagonal" }, radius 0.28,
        // color #afb0b1, circle); building it at runtime froze the page for seconds.
        loading="lazy"
        src="/world-dots.svg"
        className="h-full w-full [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)] pointer-events-none select-none"
        alt="world map"
        height="495"
        width="1056"
        draggable={false}
      />
      <svg
        viewBox={`0 0 ${WORLD_DOTS_SIZE.width} ${WORLD_DOTS_SIZE.height}`}
        className="w-full h-full absolute inset-0 pointer-events-none select-none"
      >
        {dots.map((dot, i) => {
          const startPoint = projectToWorldDots(dot.start);
          const endPoint = projectToWorldDots(dot.end);
          return (
            <g key={`path-group-${i}`}>
              <Motion.path
                d={createCurvedPath(startPoint, endPoint)}
                fill="none"
                stroke="url(#path-gradient)"
                strokeWidth="1"
                initial={{
                  pathLength: 0,
                }}
                whileInView={{
                  pathLength: 1,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 1,
                  delay: 0.5 * i,
                  ease: "easeOut",
                }}
                key={`start-upper-${i}`}
              ></Motion.path>
            </g>
          );
        })}

        <defs>
          <linearGradient id="path-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="5%" stopColor={LINE_COLOR} stopOpacity="1" />
            <stop offset="95%" stopColor={LINE_COLOR} stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>

        {dots.map((dot, i) => (
          <g key={`points-group-${i}`}>
            <g key={`start-${i}`}>
              <circle
                cx={projectToWorldDots(dot.start).x}
                cy={projectToWorldDots(dot.start).y}
                r="2"
                fill={LINE_COLOR}
              />
              <circle
                cx={projectToWorldDots(dot.start).x}
                cy={projectToWorldDots(dot.start).y}
                r="2"
                fill={LINE_COLOR}
                opacity="0.5"
              >
                <animate
                  attributeName="r"
                  from="2"
                  to="8"
                  dur="1.5s"
                  begin="0s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  from="0.5"
                  to="0"
                  dur="1.5s"
                  begin="0s"
                  repeatCount="indefinite"
                />
              </circle>
            </g>
            <g key={`end-${i}`}>
              <circle
                cx={projectToWorldDots(dot.end).x}
                cy={projectToWorldDots(dot.end).y}
                r="2"
                fill={LINE_COLOR}
              />
              <circle
                cx={projectToWorldDots(dot.end).x}
                cy={projectToWorldDots(dot.end).y}
                r="2"
                fill={LINE_COLOR}
                opacity="0.5"
              >
                <animate
                  attributeName="r"
                  from="2"
                  to="8"
                  dur="1.5s"
                  begin="0s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  from="0.5"
                  to="0"
                  dur="1.5s"
                  begin="0s"
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
