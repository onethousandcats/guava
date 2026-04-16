import { useEffect, useState } from "react";

export function TitleBar() {
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    return window.guava?.windowControls.onStateChange(({ isMaximized }) => {
      setIsMaximized(isMaximized);
    });
  }, []);

  return (
    <header className="flex h-11 shrink-0 items-center justify-between bg-guava-panel/90 pl-4 backdrop-blur titlebar-drag">
      <div className="flex items-center gap-3">
        <div className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-guava-accent text-xs font-semibold text-guava-text">
          G
        </div>
        <div className="text-sm font-medium text-guava-text">Guava</div>
      </div>

      <div className="flex items-center titlebar-no-drag">
        <WindowButton label="Minimize" onClick={() => window.guava?.windowControls.minimize()}>
          <MinimizeIcon />
        </WindowButton>
        <WindowButton label={isMaximized ? "Restore" : "Maximize"} onClick={() => window.guava?.windowControls.toggleMaximize()}>
          {isMaximized ? <RestoreIcon /> : <MaximizeIcon />}
        </WindowButton>
        <WindowButton
          label="Close"
          onClick={() => window.guava?.windowControls.close()}
          className="hover:bg-red-500/90 hover:text-white"
        >
          <CloseIcon />
        </WindowButton>
      </div>
    </header>
  );
}

interface WindowButtonProps {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  className?: string;
}

function WindowButton({ children, label, onClick, className = "" }: WindowButtonProps) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      className={`flex h-11 w-12 items-center justify-center text-guava-textMuted transition hover:bg-white/60 hover:text-guava-text ${className}`.trim()}
    >
      {children}
    </button>
  );
}

function MinimizeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 stroke-current" fill="none" strokeWidth="1.8">
      <path d="M5 12.5h14" />
    </svg>
  );
}

function MaximizeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 stroke-current" fill="none" strokeWidth="1.8">
      <rect x="5.5" y="5.5" width="13" height="13" rx="0.5" />
    </svg>
  );
}

function RestoreIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 stroke-current" fill="none" strokeWidth="1.8">
      <path d="M8.5 8.5h10v10h-10z" />
      <path d="M5.5 15.5v-10h10" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 stroke-current" fill="none" strokeWidth="1.8">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}
