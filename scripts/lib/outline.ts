/**
 * Turns a black-and-white pixel grid into smooth SVG outlines.
 *
 * 1. traceLoops: walk along the edges between "inside" and "outside" pixels.
 *    Every inside pixel has an edge on each side that touches an outside
 *    pixel; chained together, those edges form closed loops: one around
 *    each solid shape, plus one around each hole in a shape.
 * 2. Those loops are staircases (pixel edges only go across or down).
 *    Taking the midpoint of each step turns them into diagonal lines.
 * 3. simplifyLoop drops points that barely change the shape
 *    (Ramer–Douglas–Peucker: https://en.wikipedia.org/wiki/Ramer%E2%80%93Douglas%E2%80%93Peucker_algorithm).
 * 4. toSvgPath draws smooth curves through what's left.
 *
 * Coordinates are in pixels, with y pointing down like on screen.
 */

export type Point = [x: number, y: number];

export interface Mask {
  width: number;
  height: number;
  /** One entry per pixel, row by row: true = inside the shape. */
  inside: boolean[];
}

/**
 * Closed loops of pixel corners around every shape and hole. Edges are
 * directed so the inside is always on the right: outlines of shapes run
 * clockwise (on screen) and outlines of holes counter-clockwise.
 */
export function traceLoops({ width, height, inside }: Mask): Point[][] {
  const isInside = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < width && y < height && inside[y * width + x]!;

  // Every boundary edge, and which edges start at each corner.
  const edges: { from: Point; to: Point }[] = [];
  const startingAt = new Map<string, number[]>();
  const key = ([x, y]: Point) => `${x},${y}`;
  const addEdge = (from: Point, to: Point) => {
    edges.push({ from, to });
    const list = startingAt.get(key(from)) ?? [];
    list.push(edges.length - 1);
    startingAt.set(key(from), list);
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!isInside(x, y)) continue;
      if (!isInside(x, y - 1)) addEdge([x, y], [x + 1, y]); // top, going right
      if (!isInside(x + 1, y)) addEdge([x + 1, y], [x + 1, y + 1]); // right, going down
      if (!isInside(x, y + 1)) addEdge([x + 1, y + 1], [x, y + 1]); // bottom, going left
      if (!isInside(x - 1, y)) addEdge([x, y + 1], [x, y]); // left, going up
    }
  }

  const used = new Array<boolean>(edges.length).fill(false);
  const loops: Point[][] = [];

  for (let first = 0; first < edges.length; first++) {
    if (used[first]) continue;
    const loop: Point[] = [];
    let current = first;
    while (true) {
      used[current] = true;
      const { from, to } = edges[current]!;
      loop.push(from);
      const candidates = (startingAt.get(key(to)) ?? []).filter(
        (e) => !used[e],
      );
      if (candidates.length === 0) break; // back at the start
      // Where two pixels touch only at a corner, two edges leave the same
      // point. Prefer turning right, which keeps those pixels as separate
      // shapes. (Cross product > 0 means a right turn when y points down.)
      const dir: Point = [to[0] - from[0], to[1] - from[1]];
      const turn = (e: number) => {
        const next = edges[e]!;
        const nd: Point = [
          next.to[0] - next.from[0],
          next.to[1] - next.from[1],
        ];
        return dir[0] * nd[1] - dir[1] * nd[0];
      };
      current = candidates.reduce((best, e) =>
        turn(e) > turn(best) ? e : best,
      );
    }
    loops.push(loop);
  }
  return loops;
}

/** Signed area (shoelace formula): positive for shapes, negative for holes. */
export function loopArea(loop: Point[]): number {
  let sum = 0;
  for (let i = 0; i < loop.length; i++) {
    const [x1, y1] = loop[i]!;
    const [x2, y2] = loop[(i + 1) % loop.length]!;
    sum += x1 * y2 - x2 * y1;
  }
  return sum / 2;
}

/** The midpoint of each edge, which turns pixel staircases into slopes. */
export function edgeMidpoints(loop: Point[]): Point[] {
  return loop.map(([x1, y1], i) => {
    const [x2, y2] = loop[(i + 1) % loop.length]!;
    return [(x1 + x2) / 2, (y1 + y2) / 2];
  });
}

/** Distance from p to the line through a and b. */
function distanceToLine(p: Point, a: Point, b: Point): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = Math.hypot(dx, dy);
  if (length === 0) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  return Math.abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / length;
}

/**
 * Keeps only the points needed to stay within `tolerance` pixels of the
 * original loop.
 */
export function simplifyLoop(loop: Point[], tolerance: number): Point[] {
  if (loop.length <= 4) return loop;
  // Split the loop at point 0 and the point farthest from it, simplify
  // both halves as open lines, then join them.
  let far = 0;
  let farDist = -1;
  for (let i = 1; i < loop.length; i++) {
    const d = Math.hypot(loop[i]![0] - loop[0]![0], loop[i]![1] - loop[0]![1]);
    if (d > farDist) [far, farDist] = [i, d];
  }
  const keep = new Array<boolean>(loop.length).fill(false);
  keep[0] = keep[far] = true;
  markLine(loop, 0, far, tolerance, keep);
  markLine([...loop, loop[0]!], far, loop.length, tolerance, keep);
  return loop.filter((_, i) => keep[i]);
}

/** Douglas–Peucker on points[start..end], with a stack instead of recursion. */
function markLine(
  points: Point[],
  start: number,
  end: number,
  tolerance: number,
  keep: boolean[],
): void {
  const stack: [number, number][] = [[start, end]];
  while (stack.length > 0) {
    const [s, e] = stack.pop()!;
    let index = -1;
    let maxDist = tolerance;
    for (let i = s + 1; i < e; i++) {
      const d = distanceToLine(points[i]!, points[s]!, points[e]!);
      if (d > maxDist) [index, maxDist] = [i, d];
    }
    if (index !== -1) {
      if (index < keep.length) keep[index] = true;
      stack.push([s, index], [index, e]);
    }
  }
}

const round = (n: number) => Math.round(n * 10) / 10;
const mid = (a: Point, b: Point): Point => [
  (a[0] + b[0]) / 2,
  (a[1] + b[1]) / 2,
];

/**
 * An SVG path that curves smoothly through each loop: each point becomes
 * the control point of a quadratic curve between the midpoints of its two
 * neighbouring segments.
 * https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch/Paths#b%C3%A9zier_curves
 */
export function toSvgPath(loops: Point[][]): string {
  return loops
    .filter((loop) => loop.length >= 3)
    .map((loop) => {
      const n = loop.length;
      const start = mid(loop[n - 1]!, loop[0]!);
      let d = `M${round(start[0])} ${round(start[1])}`;
      for (let i = 0; i < n; i++) {
        const control = loop[i]!;
        const end = mid(control, loop[(i + 1) % n]!);
        d += `Q${round(control[0])} ${round(control[1])} ${round(end[0])} ${round(end[1])}`;
      }
      return d + "Z";
    })
    .join("");
}
