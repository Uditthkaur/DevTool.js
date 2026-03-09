interface CodeBlockProps {
  code: string;
  className?: string;
}

export default function CodeBlock({ code, className = "" }: CodeBlockProps) {
  return (
    <pre className={`code-block rounded-lg p-5 overflow-x-auto text-sm font-mono leading-relaxed ${className}`}>
      <code className="text-foreground">{code}</code>
    </pre>
  );
}
