export const LABEL_FONT = "Helvetica Neue, Helvetica, Arial, sans-serif";

const MIN_SIZE = 7;
const INSET = 2; // gap between the text and the edge of the circle

/**
 * Break a graph label into lines that stay inside its circle: at spaces and
 * after hyphens or slashes first, then with smaller text (down to 7px) for words
 * that are too long, and only then with a larger circle.
 */
export function fitLabel(
  label: string,
  diameter: number,
  maxSize: number,
  weight: number
) {
  const parts = label.trim().split(/(?<=\s|[^\s\-–/(]{2}[-–/])/);
  const pen = document.createElement("canvas").getContext("2d")!;
  pen.font = `${weight} 100px ${LABEL_FONT}`;
  // Widths per pixel of font size, with and without the trailing space.
  const full = parts.map(p => pen.measureText(p).width / 100);
  const bare = parts.map(p => pen.measureText(p.trimEnd()).width / 100);

  const breakLines = (radius: number, size: number) => {
    for (let count = 1; count * size < radius * 2; count++) {
      const lines: string[] = [];
      let next = 0;
      while (lines.length < count && next < parts.length) {
        const edge = (Math.abs(lines.length - (count - 1) / 2) + 0.5) * size;
        const room = (2 * Math.sqrt(radius ** 2 - edge ** 2)) / size;
        const start = next;
        for (
          let used = 0;
          next < parts.length && used + bare[next] <= room;
          next++
        )
          used += full[next];
        if (next === start) break;
        lines.push(parts.slice(start, next).join("").trim());
      }
      if (next === parts.length && lines.length === count)
        return lines.join("\n");
    }
    return null;
  };

  for (let d = diameter; d <= diameter * 3; d += 2) {
    for (
      let size = d === diameter ? maxSize : MIN_SIZE;
      size >= MIN_SIZE;
      size -= 0.5
    ) {
      const text = breakLines(d / 2 - INSET, size);
      if (text !== null) return { text, size, diameter: d };
    }
  }
  return { text: label, size: MIN_SIZE, diameter };
}
