import { useRef, useState } from "react";
import { Eye, Layers, Code2, Zap, MousePointer, Shield, Box, Terminal, Github, Package, ArrowRight } from "lucide-react";
import DevLensInspector from "@/components/DevLensInspector";
import FeatureCard from "@/components/FeatureCard";
import CodeBlock from "@/components/CodeBlock";

const INSTALL_CODE = `npm install devlens-js`;

const USAGE_CODE = `import DevLens from "devlens-js"

// Start with defaults
DevLens.start()

// Or with custom config
DevLens.start({
  highlightColor: "#00ffcc",
  overlayPosition: "cursor"
})`;

const DEMO_ELEMENTS = [
  { tag: "div", classes: "card product-card", label: "Product Card", children: (
    <>
      <div className="text-xs text-muted-foreground mb-1 font-mono">&lt;img&gt;</div>
      <div className="w-full h-20 rounded bg-secondary/50 mb-3 flex items-center justify-center">
        <Box className="w-6 h-6 text-muted-foreground" />
      </div>
      <div className="text-sm font-semibold text-foreground mb-1">Widget Pro</div>
      <div className="text-xs text-primary font-mono">$49.99</div>
    </>
  )},
  { tag: "button", classes: "btn btn-primary", label: "CTA Button", children: (
    <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-medium text-sm w-full" onClick={() => {}}>
      Add to Cart
    </button>
  )},
  { tag: "nav", classes: "navbar main-nav", label: "Navigation", children: (
    <div className="flex gap-4 text-sm">
      <span className="text-primary">Home</span>
      <span className="text-muted-foreground">Products</span>
      <span className="text-muted-foreground">About</span>
      <span className="text-muted-foreground">Contact</span>
    </div>
  )},
  { tag: "form", classes: "search-form", label: "Search Input", children: (
    <div className="flex gap-2">
      <input className="bg-secondary border border-border rounded px-3 py-1.5 text-sm text-foreground flex-1 outline-none focus:border-primary" placeholder="Search..." readOnly />
      <div className="bg-primary text-primary-foreground px-3 py-1.5 rounded text-sm cursor-pointer">Go</div>
    </div>
  )},
];

const features = [
  { icon: MousePointer, title: "Smart DOM Inspector", description: "Hover any element to instantly see tag name, classes, dimensions, and position in the DOM tree." },
  { icon: Layers, title: "CSS Source Viewer", description: "View computed styles including display, position, font-size, and background color in real-time." },
  { icon: Zap, title: "Event Detection", description: "Detect click, submit, mouseover, and other DOM events attached to any element." },
  { icon: Eye, title: "Framework Detection", description: "Automatically detect React, Vue, or Angular on any page you inspect." },
  { icon: Shield, title: "Accessibility Hints", description: "Get instant warnings about missing alt text, empty links, and ARIA issues." },
  { icon: Code2, title: "Zero Dependencies", description: "Pure vanilla JavaScript with ES modules. Lightweight and framework-agnostic." },
];

export default function Index() {
  const [inspectorActive, setInspectorActive] = useState(false);
  const demoRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen gradient-mesh">
      {/* Nav */}
      <nav className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-primary" />
            <span className="font-mono font-bold text-foreground">DevLens<span className="text-primary">.js</span></span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#demo" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Demo</a>
            <a href="#install" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Install</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="container mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-secondary/60 border border-border rounded-full px-4 py-1.5 mb-8">
          <Package className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs text-muted-foreground font-mono">v1.0.0 — Open Source</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          <span className="text-foreground">Inspect any element</span>
          <br />
          <span className="text-primary glow-text">instantly.</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
          A lightweight JavaScript library that helps developers understand any webpage by hovering over elements and displaying useful information in a floating overlay.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <a href="#demo" className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center gap-2 glow-primary">
            Try Live Demo <ArrowRight className="w-4 h-4" />
          </a>
          <div className="code-block rounded-lg px-5 py-3 font-mono text-sm flex items-center gap-3">
            <span className="text-muted-foreground">$</span>
            <span className="text-foreground">{INSTALL_CODE}</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-4 text-foreground">Everything you need</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">Built for developer productivity. Zero config. Drop it into any project.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* Live Demo */}
      <section id="demo" className="container mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-4 text-foreground">Live Demo</h2>
        <p className="text-muted-foreground text-center mb-4 max-w-lg mx-auto">
          Toggle the inspector and hover over the elements below to see DevLens in action.
        </p>

        <div className="flex justify-center mb-8">
          <button
            onClick={() => setInspectorActive(!inspectorActive)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${
              inspectorActive
                ? "bg-primary text-primary-foreground glow-primary"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            <Eye className="w-4 h-4" />
            {inspectorActive ? "Inspector Active" : "Activate Inspector"}
          </button>
        </div>

        <div
          ref={demoRef}
          className="relative max-w-3xl mx-auto bg-card border border-border rounded-xl p-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {DEMO_ELEMENTS.map((el, i) => (
            <div key={i} className="bg-secondary/30 border border-border rounded-lg p-4">
              <div className="text-[10px] font-mono text-muted-foreground mb-2 uppercase tracking-wider">{el.label}</div>
              {el.children}
            </div>
          ))}
          <DevLensInspector active={inspectorActive} containerRef={demoRef as React.RefObject<HTMLElement>} />
        </div>
      </section>

      {/* Install / Usage */}
      <section id="install" className="container mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-4 text-foreground">Get Started</h2>
        <p className="text-muted-foreground text-center mb-10 max-w-lg mx-auto">Two lines to inspect any page.</p>
        <div className="max-w-2xl mx-auto space-y-4">
          <CodeBlock code={USAGE_CODE} />
        </div>
      </section>

      {/* Project Structure */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-4 text-foreground">Project Structure</h2>
        <p className="text-muted-foreground text-center mb-10 max-w-lg mx-auto">Clean, modular architecture ready for npm.</p>
        <CodeBlock
          className="max-w-lg mx-auto"
          code={`devlens-js/
├── src/
│   ├── core/
│   │   ├── inspector.js
│   │   ├── elementData.js
│   │   └── overlay.js
│   ├── utils/
│   │   ├── dom.js
│   │   └── style.js
│   └── index.js
├── dist/
├── package.json
└── README.md`}
        />
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-10">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="font-mono text-sm text-muted-foreground">DevLens<span className="text-primary">.js</span></span>
          </div>
          <p className="text-xs text-muted-foreground">Open source · MIT License · Built for developers</p>
        </div>
      </footer>
    </div>
  );
}
