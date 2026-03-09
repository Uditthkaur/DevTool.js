import { useCallback, useEffect, useRef, useState } from "react";

interface ElementInfo {
  tagName: string;
  id: string;
  classes: string[];
  width: number;
  height: number;
  margin: string;
  padding: string;
  display: string;
  position: string;
  fontSize: string;
  bgColor: string;
  depth: number;
  events: string[];
  framework: string | null;
  accessibilityHints: string[];
}

interface OverlayPosition {
  x: number;
  y: number;
}

function getDepth(el: HTMLElement): number {
  let depth = 0;
  let current: HTMLElement | null = el;
  while (current?.parentElement) {
    depth++;
    current = current.parentElement;
  }
  return depth;
}

function detectFramework(): string | null {
  if ((window as any).__REACT_DEVTOOLS_GLOBAL_HOOK__) return "React";
  if ((document.querySelector("[data-v-]") || (window as any).__VUE__)) return "Vue";
  if ((window as any).ng || document.querySelector("[ng-version]")) return "Angular";
  return null;
}

function getEvents(el: HTMLElement): string[] {
  const events: string[] = [];
  const common = ["onclick", "onmouseover", "onsubmit", "onchange", "oninput", "onfocus", "onblur", "onkeydown"];
  common.forEach((evt) => {
    if ((el as any)[evt]) events.push(evt.replace("on", ""));
  });
  // Check for React synthetic events
  const keys = Object.keys(el);
  keys.forEach((key) => {
    if (key.startsWith("__reactEvents") || key.startsWith("__reactFiber")) {
      if (!events.includes("react-bound")) events.push("react-bound");
    }
  });
  return events;
}

function getAccessibilityHints(el: HTMLElement): string[] {
  const hints: string[] = [];
  const tag = el.tagName.toLowerCase();
  if (tag === "img" && !el.getAttribute("alt")) hints.push("Missing alt attribute");
  if (tag === "a" && !el.textContent?.trim()) hints.push("Empty link text");
  if (tag === "button" && !el.textContent?.trim() && !el.getAttribute("aria-label")) hints.push("No accessible name");
  if (!el.getAttribute("role") && ["div", "span"].includes(tag) && el.onclick) hints.push("Interactive element missing role");
  return hints;
}

function getElementInfo(el: HTMLElement): ElementInfo {
  const styles = getComputedStyle(el);
  const rect = el.getBoundingClientRect();
  return {
    tagName: el.tagName,
    id: el.id,
    classes: Array.from(el.classList),
    width: Math.round(rect.width),
    height: Math.round(rect.height),
    margin: `${styles.marginTop} ${styles.marginRight} ${styles.marginBottom} ${styles.marginLeft}`,
    padding: `${styles.paddingTop} ${styles.paddingRight} ${styles.paddingBottom} ${styles.paddingLeft}`,
    display: styles.display,
    position: styles.position,
    fontSize: styles.fontSize,
    bgColor: styles.backgroundColor,
    depth: getDepth(el),
    events: getEvents(el),
    framework: detectFramework(),
    accessibilityHints: getAccessibilityHints(el),
  };
}

interface DevLensInspectorProps {
  active: boolean;
  containerRef: React.RefObject<HTMLElement>;
  highlightColor?: string;
}

export default function DevLensInspector({ active, containerRef, highlightColor = "#00e5a0" }: DevLensInspectorProps) {
  const [info, setInfo] = useState<ElementInfo | null>(null);
  const [pos, setPos] = useState<OverlayPosition>({ x: 0, y: 0 });
  const highlightRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!active) return;
      const target = e.target as HTMLElement;
      if (!containerRef.current?.contains(target)) return;
      if (overlayRef.current?.contains(target) || highlightRef.current?.contains(target)) return;

      const data = getElementInfo(target);
      setInfo(data);

      const rect = target.getBoundingClientRect();
      if (highlightRef.current) {
        highlightRef.current.style.top = `${rect.top + window.scrollY}px`;
        highlightRef.current.style.left = `${rect.left + window.scrollX}px`;
        highlightRef.current.style.width = `${rect.width}px`;
        highlightRef.current.style.height = `${rect.height}px`;
        highlightRef.current.style.display = "block";
      }

      const overlayW = 300;
      const overlayH = 340;
      let ox = e.clientX + 16;
      let oy = e.clientY + 16;
      if (ox + overlayW > window.innerWidth) ox = e.clientX - overlayW - 16;
      if (oy + overlayH > window.innerHeight) oy = e.clientY - overlayH - 16;
      setPos({ x: ox, y: oy });
    },
    [active, containerRef]
  );

  const handleMouseLeave = useCallback(() => {
    setInfo(null);
    if (highlightRef.current) highlightRef.current.style.display = "none";
  }, []);

  useEffect(() => {
    if (!active) {
      setInfo(null);
      if (highlightRef.current) highlightRef.current.style.display = "none";
      return;
    }
    document.addEventListener("mousemove", handleMouseMove);
    containerRef.current?.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      containerRef.current?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [active, handleMouseMove, handleMouseLeave, containerRef]);

  if (!active || !info) return (
    <div
      ref={highlightRef}
      style={{
        display: "none",
        position: "absolute",
        pointerEvents: "none",
        zIndex: 99998,
        border: `2px solid ${highlightColor}`,
        backgroundColor: `${highlightColor}15`,
        transition: "all 0.08s ease-out",
      }}
    />
  );

  return (
    <>
      <div
        ref={highlightRef}
        style={{
          position: "absolute",
          pointerEvents: "none",
          zIndex: 99998,
          border: `2px solid ${highlightColor}`,
          backgroundColor: `${highlightColor}15`,
          transition: "all 0.08s ease-out",
        }}
      />
      <div
        ref={overlayRef}
        style={{
          position: "fixed",
          top: pos.y,
          left: pos.x,
          zIndex: 99999,
          pointerEvents: "none",
          width: 300,
        }}
        className="rounded-lg code-block p-4 shadow-2xl"
      >
        <div className="flex items-center gap-2 mb-3 border-b border-border pb-2">
          <span className="text-primary font-mono text-sm font-bold">{"<"}{info.tagName.toLowerCase()}{">"}</span>
          {info.id && <span className="text-accent font-mono text-xs">#{info.id}</span>}
        </div>

        {info.classes.length > 0 && (
          <Row label="Classes" value={info.classes.slice(0, 3).join(" ")} />
        )}
        <Row label="Size" value={`${info.width} × ${info.height}`} />
        <Row label="Margin" value={info.margin} />
        <Row label="Padding" value={info.padding} />
        <Row label="Display" value={info.display} />
        <Row label="Position" value={info.position} />
        <Row label="Font" value={info.fontSize} />
        <Row label="Depth" value={String(info.depth)} />

        {info.events.length > 0 && (
          <div className="mt-2 pt-2 border-t border-border">
            <span className="text-xs text-muted-foreground">Events: </span>
            <span className="text-xs text-primary font-mono">{info.events.join(", ")}</span>
          </div>
        )}

        {info.framework && (
          <div className="mt-1">
            <span className="text-xs text-muted-foreground">Framework: </span>
            <span className="text-xs text-accent font-mono">{info.framework}</span>
          </div>
        )}

        {info.accessibilityHints.length > 0 && (
          <div className="mt-2 pt-2 border-t border-border">
            {info.accessibilityHints.map((h, i) => (
              <div key={i} className="text-xs text-destructive">⚠ {h}</div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-xs py-0.5">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-foreground font-mono truncate ml-2 max-w-[180px] text-right">{value}</span>
    </div>
  );
}
