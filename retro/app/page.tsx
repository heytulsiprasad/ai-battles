"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface WindowState {
  id: string;
  title: string;
  icon: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
  content: React.ReactNode;
}

interface DesktopIcon {
  id: string;
  label: string;
  icon: string;
  action: () => void;
}

const BOOT_MESSAGES = [
  "RetroOS 95 v4.00.950",
  "",
  "Copyright (c) 1995-2024 RetroSoft Corporation",
  "",
  "Starting RetroOS 95...",
  "",
  "HIMEM is testing extended memory...done.",
  "Loading device drivers...",
  "  MOUSE.SYS    ...loaded",
  "  SOUND.SYS    ...loaded",
  "  DISPLAY.SYS  ...loaded",
  "",
  "Initializing system components...",
  "Loading desktop environment...",
];

export default function Home() {
  const [bootComplete, setBootComplete] = useState(false);
  const [bootLines, setBootLines] = useState<string[]>([]);
  const [showDesktop, setShowDesktop] = useState(false);
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [zIndexCounter, setZIndexCounter] = useState(100);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [dragState, setDragState] = useState<{
    windowId: string;
    startX: number;
    startY: number;
    windowStartX: number;
    windowStartY: number;
  } | null>(null);
  const [resizeState, setResizeState] = useState<{
    windowId: string;
    startX: number;
    startY: number;
    startWidth: number;
    startHeight: number;
    direction: string;
  } | null>(null);
  const [errorDialog, setErrorDialog] = useState<{
    title: string;
    message: string;
    icon: string;
  } | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showLoadingWindow, setShowLoadingWindow] = useState(false);

  const desktopRef = useRef<HTMLDivElement>(null);

  // Boot sequence
  useEffect(() => {
    let lineIndex = 0;
    const bootInterval = setInterval(() => {
      if (lineIndex < BOOT_MESSAGES.length) {
        setBootLines((prev) => [...prev, BOOT_MESSAGES[lineIndex]]);
        lineIndex++;
      } else {
        clearInterval(bootInterval);
        setTimeout(() => {
          setBootComplete(true);
          setTimeout(() => setShowDesktop(true), 500);
        }, 800);
      }
    }, 150);

    return () => clearInterval(bootInterval);
  }, []);

  // Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Window management
  const openWindow = useCallback(
    (id: string, title: string, icon: string, content: React.ReactNode, width = 400, height = 300) => {
      const existingWindow = windows.find((w) => w.id === id);
      if (existingWindow) {
        if (existingWindow.minimized) {
          setWindows((prev) =>
            prev.map((w) =>
              w.id === id
                ? { ...w, minimized: false, zIndex: zIndexCounter + 1 }
                : w
            )
          );
          setZIndexCounter((prev) => prev + 1);
        }
        focusWindow(id);
        return;
      }

      const offset = (windows.length % 5) * 30;
      const newWindow: WindowState = {
        id,
        title,
        icon,
        x: 100 + offset,
        y: 50 + offset,
        width,
        height,
        zIndex: zIndexCounter + 1,
        minimized: false,
        maximized: false,
        content,
      };
      setWindows((prev) => [...prev, newWindow]);
      setZIndexCounter((prev) => prev + 1);
      setActiveWindowId(id);
    },
    [windows, zIndexCounter]
  );

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
    setActiveWindowId(null);
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
    setActiveWindowId(null);
  }, []);

  const maximizeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              maximized: !w.maximized,
              x: w.maximized ? 100 : 0,
              y: w.maximized ? 50 : 0,
              width: w.maximized ? 400 : window.innerWidth,
              height: w.maximized ? 300 : window.innerHeight - 28,
            }
          : w
      )
    );
  }, []);

  const focusWindow = useCallback(
    (id: string) => {
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id ? { ...w, zIndex: zIndexCounter + 1 } : w
        )
      );
      setZIndexCounter((prev) => prev + 1);
      setActiveWindowId(id);
      setStartMenuOpen(false);
    },
    [zIndexCounter]
  );

  // Drag handling
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (dragState) {
        const deltaX = e.clientX - dragState.startX;
        const deltaY = e.clientY - dragState.startY;
        setWindows((prev) =>
          prev.map((w) =>
            w.id === dragState.windowId
              ? {
                  ...w,
                  x: Math.max(0, dragState.windowStartX + deltaX),
                  y: Math.max(0, dragState.windowStartY + deltaY),
                }
              : w
          )
        );
      }
      if (resizeState) {
        const deltaX = e.clientX - resizeState.startX;
        const deltaY = e.clientY - resizeState.startY;
        setWindows((prev) =>
          prev.map((w) => {
            if (w.id !== resizeState.windowId) return w;
            let newWidth = resizeState.startWidth;
            let newHeight = resizeState.startHeight;
            if (resizeState.direction.includes("e")) {
              newWidth = Math.max(200, resizeState.startWidth + deltaX);
            }
            if (resizeState.direction.includes("s")) {
              newHeight = Math.max(100, resizeState.startHeight + deltaY);
            }
            return { ...w, width: newWidth, height: newHeight };
          })
        );
      }
    },
    [dragState, resizeState]
  );

  const handleMouseUp = useCallback(() => {
    setDragState(null);
    setResizeState(null);
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  // Close start menu when clicking outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".win-start-menu") && !target.closest(".win-start-btn")) {
        setStartMenuOpen(false);
      }
    };
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  // Window Contents
  const AboutContent = () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4 items-start">
        <div className="win-about-logo">🖥️</div>
        <div className="flex flex-col gap-2">
          <div className="font-bold text-lg" style={{ fontFamily: "var(--font-pixel)" }}>
            RetroOS 95
          </div>
          <div className="text-xs">Version 4.00.950 B</div>
          <div className="text-xs">Copyright © 1995-2024</div>
          <div className="text-xs">RetroSoft Corporation</div>
        </div>
      </div>
      <div className="win-border-inset p-2 text-xs">
        <p>This product is licensed to:</p>
        <p className="font-bold mt-1">Nostalgic User</p>
        <p>All rights reserved.</p>
      </div>
      <div className="flex gap-2 text-xs items-center">
        <span>Physical Memory:</span>
        <span className="font-bold">640 KB</span>
        <span className="text-gray-600">(That should be enough for anyone)</span>
      </div>
    </div>
  );

  const NotepadContent = () => {
    const [text, setText] = useState(`Welcome to RetroOS 95 Notepad!

This is a simulation of the classic
Windows 95/98 desktop experience.

Feel free to type here and explore
the nostalgic interface.

~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~

Features:
• Draggable windows
• Resizable windows
• Start menu
• Multiple applications
• Boot sequence
• CRT effects

Enjoy your trip down memory lane!`);

    return (
      <textarea
        className="win-field w-full h-full resize-none"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ fontFamily: "Courier New, monospace", fontSize: "12px" }}
      />
    );
  };

  const ProjectsContent = () => (
    <div className="win-content-inset h-full">
      <div className="flex flex-col gap-2">
        <div className="win-tree-item">
          <span>📁</span> <span>My Projects</span>
        </div>
        <div className="win-tree-item pl-4">
          <span>📄</span> <span>retro-website.html</span>
        </div>
        <div className="win-tree-item pl-4">
          <span>📄</span> <span>cool-game.exe</span>
        </div>
        <div className="win-tree-item pl-4">
          <span>📁</span> <span>images</span>
        </div>
        <div className="win-tree-item pl-8">
          <span>🖼️</span> <span>background.bmp</span>
        </div>
        <div className="win-tree-item pl-8">
          <span>🖼️</span> <span>icon.ico</span>
        </div>
        <div className="win-tree-item">
          <span>📁</span> <span>Downloads</span>
        </div>
        <div className="win-tree-item pl-4">
          <span>💾</span> <span>setup.exe</span>
        </div>
        <div className="win-tree-item">
          <span>📁</span> <span>Documents</span>
        </div>
        <div className="win-tree-item pl-4">
          <span>📄</span> <span>readme.txt</span>
        </div>
        <div className="win-tree-item pl-4">
          <span>📄</span> <span>todo.doc</span>
        </div>
      </div>
    </div>
  );

  const SettingsContent = () => {
    const [activeTab, setActiveTab] = useState("display");
    return (
      <div className="flex flex-col gap-2">
        <div className="win-tabs">
          <button
            className={`win-tab ${activeTab === "display" ? "active" : ""}`}
            onClick={() => setActiveTab("display")}
          >
            Display
          </button>
          <button
            className={`win-tab ${activeTab === "sound" ? "active" : ""}`}
            onClick={() => setActiveTab("sound")}
          >
            Sound
          </button>
          <button
            className={`win-tab ${activeTab === "system" ? "active" : ""}`}
            onClick={() => setActiveTab("system")}
          >
            System
          </button>
        </div>
        <div className="win-tab-content">
          {activeTab === "display" && (
            <div className="flex flex-col gap-3">
              <div className="win-groupbox">
                <div className="win-groupbox-title">Color Scheme</div>
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="win-checkbox" defaultChecked />
                    <span>Windows Standard</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="win-checkbox" />
                    <span>High Contrast</span>
                  </label>
                </div>
              </div>
              <div className="win-groupbox">
                <div className="win-groupbox-title">Resolution</div>
                <select className="win-field w-full">
                  <option>640 x 480</option>
                  <option>800 x 600</option>
                  <option selected>1024 x 768</option>
                </select>
              </div>
            </div>
          )}
          {activeTab === "sound" && (
            <div className="flex flex-col gap-3">
              <div className="win-groupbox">
                <div className="win-groupbox-title">Volume</div>
                <div className="flex items-center gap-2">
                  <span>🔈</span>
                  <div className="win-progress flex-1">
                    <div className="win-progress-bar" style={{ width: "70%" }} />
                  </div>
                  <span>🔊</span>
                </div>
              </div>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="win-checkbox" defaultChecked />
                <span>Enable system sounds</span>
              </label>
            </div>
          )}
          {activeTab === "system" && (
            <div className="flex flex-col gap-2 text-xs">
              <p><strong>Computer:</strong> Retro-PC</p>
              <p><strong>Processor:</strong> Intel Pentium 133MHz</p>
              <p><strong>RAM:</strong> 32 MB</p>
              <p><strong>Hard Drive:</strong> 1.2 GB</p>
              <p><strong>Graphics:</strong> S3 Trio64 2MB</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const InternetContent = () => {
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
      const interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            clearInterval(interval);
            setLoading(false);
            return 100;
          }
          return p + Math.random() * 15;
        });
      }, 200);
      return () => clearInterval(interval);
    }, []);

    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center h-full gap-4">
          <div className="text-center">
            <div className="text-lg mb-2">🌐</div>
            <div>Connecting to the World Wide Web...</div>
          </div>
          <div className="win-progress w-48">
            <div
              className="win-progress-bar"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <div className="text-xs text-gray-600">
            {progress < 30 && "Dialing..."}
            {progress >= 30 && progress < 60 && "Authenticating..."}
            {progress >= 60 && progress < 90 && "Connecting..."}
            {progress >= 90 && "Almost there..."}
          </div>
        </div>
      );
    }

    return (
      <div className="win-content-inset h-full flex flex-col">
        <div className="flex items-center gap-2 mb-2 p-1 bg-gray-100">
          <span className="text-xs">Address:</span>
          <input
            className="win-field flex-1"
            defaultValue="http://www.retro-web.com/"
          />
          <button className="win-button text-xs" style={{ minWidth: "auto", padding: "2px 8px" }}>
            Go
          </button>
        </div>
        <div className="flex-1 bg-white p-4 overflow-auto">
          <div className="text-center">
            <h1 style={{ fontFamily: "var(--font-pixel)", fontSize: "32px", color: "#000080" }}>
              Welcome to the Web!
            </h1>
            <hr className="my-4" />
            <p className="mb-4">
              <img
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='88' height='31'%3E%3Crect fill='%23000080' width='88' height='31'/%3E%3Ctext fill='white' x='44' y='20' text-anchor='middle' font-size='10' font-family='Arial'%3ENetscape NOW%3C/text%3E%3C/svg%3E"
                alt="Netscape Now"
                className="inline-block"
              />
            </p>
            <p className="text-sm mb-2">
              You are visitor #<span className="font-bold">000,042</span>
            </p>
            <p className="text-xs text-gray-600">
              Best viewed with Netscape Navigator 3.0 at 800x600
            </p>
            <hr className="my-4" />
            <div className="flex justify-center gap-4 flex-wrap">
              <a className="win-link">📧 Email Me</a>
              <a className="win-link">📚 Guestbook</a>
              <a className="win-link">🔗 Links</a>
              <a className="win-link">🆕 What&apos;s New</a>
            </div>
            <hr className="my-4" />
            <p className="text-xs blink" style={{ color: "red" }}>
              🚧 UNDER CONSTRUCTION 🚧
            </p>
          </div>
        </div>
      </div>
    );
  };

  const GamesContent = () => (
    <div className="flex flex-col gap-3 p-2">
      <div className="text-center mb-2">
        <div style={{ fontFamily: "var(--font-pixel)", fontSize: "20px" }}>
          🎮 Games
        </div>
      </div>
      <button
        className="win-button w-full flex items-center gap-2"
        onClick={() =>
          setErrorDialog({
            title: "Solitaire",
            message: "Unable to locate CARDS.DLL\n\nPlease insert RetroOS 95 CD-ROM.",
            icon: "❌",
          })
        }
      >
        <span>🃏</span> Solitaire
      </button>
      <button
        className="win-button w-full flex items-center gap-2"
        onClick={() =>
          setErrorDialog({
            title: "Minesweeper",
            message: "This game requires 256 colors.\n\nYour current display setting is 16 colors.",
            icon: "⚠️",
          })
        }
      >
        <span>💣</span> Minesweeper
      </button>
      <button
        className="win-button w-full flex items-center gap-2"
        onClick={() => {
          setShowLoadingWindow(true);
          setLoadingProgress(0);
        }}
      >
        <span>🎯</span> 3D Pinball
      </button>
      <button
        className="win-button w-full flex items-center gap-2"
        onClick={() =>
          setErrorDialog({
            title: "SkiFree",
            message: "You have been eaten by the Abominable Snowman.\n\nGame Over.",
            icon: "🎿",
          })
        }
      >
        <span>⛷️</span> SkiFree
      </button>
    </div>
  );

  // Loading window effect
  useEffect(() => {
    if (showLoadingWindow) {
      const interval = setInterval(() => {
        setLoadingProgress((p) => {
          if (p >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setShowLoadingWindow(false);
              setErrorDialog({
                title: "3D Pinball",
                message: "Insufficient memory to run this application.\n\nClose some windows and try again.",
                icon: "❌",
              });
            }, 500);
            return 100;
          }
          return p + Math.random() * 8;
        });
      }, 150);
      return () => clearInterval(interval);
    }
  }, [showLoadingWindow]);

  // Desktop icons configuration
  const desktopIcons: DesktopIcon[] = [
    {
      id: "my-computer",
      label: "My Computer",
      icon: "🖥️",
      action: () =>
        openWindow("my-computer", "My Computer", "🖥️", <ProjectsContent />, 350, 300),
    },
    {
      id: "recycle-bin",
      label: "Recycle Bin",
      icon: "🗑️",
      action: () =>
        setErrorDialog({
          title: "Recycle Bin",
          message: "The Recycle Bin is empty.",
          icon: "ℹ️",
        }),
    },
    {
      id: "network",
      label: "Network Neighborhood",
      icon: "🌐",
      action: () =>
        openWindow("internet", "Internet Explorer", "🌐", <InternetContent />, 500, 400),
    },
    {
      id: "notepad",
      label: "Notepad",
      icon: "📝",
      action: () =>
        openWindow("notepad", "Notepad - Untitled", "📝", <NotepadContent />, 450, 350),
    },
    {
      id: "games",
      label: "Games",
      icon: "🎮",
      action: () => openWindow("games", "Games", "🎮", <GamesContent />, 250, 280),
    },
    {
      id: "readme",
      label: "README.txt",
      icon: "📄",
      action: () =>
        openWindow(
          "readme",
          "README.txt - Notepad",
          "📄",
          <div className="win-content-inset h-full" style={{ fontFamily: "Courier New", fontSize: "12px" }}>
            <pre className="whitespace-pre-wrap">{`================================
  WELCOME TO RETRO OS 95
================================

Thank you for visiting this
nostalgic recreation of the
classic Windows 95 experience.

FEATURES:
---------
* Draggable windows
* Resizable windows
* Working start menu
* Boot sequence
* CRT scan lines
* System dialogs
* Multiple apps

TIPS:
-----
* Double-click icons to open
* Drag title bars to move
* Click corners to resize

Enjoy your trip back to 1995!

================================`}</pre>
          </div>,
          400,
          350
        ),
    },
  ];

  // Start menu items
  const startMenuItems = [
    { icon: "📁", label: "Programs", action: () => openWindow("my-computer", "My Computer", "🖥️", <ProjectsContent />, 350, 300) },
    { icon: "📄", label: "Documents", action: () => openWindow("notepad", "Notepad - Untitled", "📝", <NotepadContent />, 450, 350) },
    { icon: "⚙️", label: "Settings", action: () => openWindow("settings", "Control Panel", "⚙️", <SettingsContent />, 380, 320) },
    { icon: "🔍", label: "Find", action: () => setErrorDialog({ title: "Find", message: "No results found.", icon: "🔍" }) },
    { icon: "❓", label: "Help", action: () => openWindow("about", "About RetroOS 95", "🖥️", <AboutContent />, 380, 280) },
    { icon: "▶️", label: "Run...", action: () => setErrorDialog({ title: "Run", message: "The command 'fun.exe' was not found.", icon: "❌" }) },
    { separator: true },
    { icon: "🔌", label: "Shut Down...", action: () => setErrorDialog({ title: "Shut Down", message: "It is now safe to turn off your computer.", icon: "⚠️" }) },
  ];

  const renderWindow = (win: WindowState) => {
    if (win.minimized) return null;

    return (
      <div
        key={win.id}
        className="win-window"
        style={{
          left: win.x,
          top: win.y,
          width: win.width,
          height: win.height,
          zIndex: win.zIndex,
        }}
        onMouseDown={() => focusWindow(win.id)}
      >
        {/* Title Bar */}
        <div
          className={`win-title-bar ${activeWindowId !== win.id ? "inactive" : ""}`}
          onMouseDown={(e) => {
            if ((e.target as HTMLElement).closest(".win-control-btn")) return;
            setDragState({
              windowId: win.id,
              startX: e.clientX,
              startY: e.clientY,
              windowStartX: win.x,
              windowStartY: win.y,
            });
          }}
        >
          <div className="win-title-text">
            <span className="win-icon-placeholder">{win.icon}</span>
            {win.title}
          </div>
          <div className="win-controls">
            <button
              className="win-control-btn"
              onClick={() => minimizeWindow(win.id)}
              title="Minimize"
            >
              _
            </button>
            <button
              className="win-control-btn"
              onClick={() => maximizeWindow(win.id)}
              title="Maximize"
            >
              □
            </button>
            <button
              className="win-control-btn"
              onClick={() => closeWindow(win.id)}
              title="Close"
            >
              ×
            </button>
          </div>
        </div>

        {/* Menu Bar (for some windows) */}
        {(win.id === "notepad" || win.id === "readme") && (
          <div className="win-menu-bar">
            <span className="win-menu-item"><u>F</u>ile</span>
            <span className="win-menu-item"><u>E</u>dit</span>
            <span className="win-menu-item"><u>S</u>earch</span>
            <span className="win-menu-item"><u>H</u>elp</span>
          </div>
        )}

        {/* Content */}
        <div className="win-content flex-1 overflow-hidden">
          {win.content}
        </div>

        {/* Status Bar */}
        {(win.id === "my-computer" || win.id === "internet") && (
          <div className="win-status-bar">
            <div className="win-status-section">Ready</div>
          </div>
        )}

        {/* Resize Handles */}
        <div
          className="resize-handle resize-handle-e"
          onMouseDown={(e) => {
            e.stopPropagation();
            setResizeState({
              windowId: win.id,
              startX: e.clientX,
              startY: e.clientY,
              startWidth: win.width,
              startHeight: win.height,
              direction: "e",
            });
          }}
        />
        <div
          className="resize-handle resize-handle-s"
          onMouseDown={(e) => {
            e.stopPropagation();
            setResizeState({
              windowId: win.id,
              startX: e.clientX,
              startY: e.clientY,
              startWidth: win.width,
              startHeight: win.height,
              direction: "s",
            });
          }}
        />
        <div
          className="resize-handle resize-handle-se"
          onMouseDown={(e) => {
            e.stopPropagation();
            setResizeState({
              windowId: win.id,
              startX: e.clientX,
              startY: e.clientY,
              startWidth: win.width,
              startHeight: win.height,
              direction: "se",
            });
          }}
        />
      </div>
    );
  };

  return (
    <>
      {/* Boot Screen */}
      <div className={`boot-screen ${bootComplete ? "boot-hidden" : ""}`}>
        {bootLines.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
        {!bootComplete && (
          <div>
            <span className="boot-cursor" />
          </div>
        )}
      </div>

      {/* Desktop */}
      {showDesktop && (
        <div
          ref={desktopRef}
          className="crt-screen crt-flicker fixed inset-0"
          style={{ paddingBottom: "28px" }}
          onClick={() => setStartMenuOpen(false)}
        >
          {/* Desktop Icons */}
          <div className="p-2 flex flex-col flex-wrap gap-2 h-full content-start">
            {desktopIcons.map((icon) => (
              <div
                key={icon.id}
                className="desktop-icon"
                onDoubleClick={icon.action}
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && icon.action()}
              >
                <div className="icon-image">{icon.icon}</div>
                <div className="icon-label">{icon.label}</div>
              </div>
            ))}
          </div>

          {/* Windows */}
          {windows.map(renderWindow)}

          {/* Error Dialog */}
          {errorDialog && (
            <div
              className="win-window win-dialog"
              style={{
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 99999,
              }}
            >
              <div className="win-title-bar">
                <div className="win-title-text">{errorDialog.title}</div>
                <div className="win-controls">
                  <button
                    className="win-control-btn"
                    onClick={() => setErrorDialog(null)}
                  >
                    ×
                  </button>
                </div>
              </div>
              <div className="win-dialog-content">
                <div className="win-dialog-icon">{errorDialog.icon}</div>
                <div className="win-dialog-text" style={{ whiteSpace: "pre-line" }}>
                  {errorDialog.message}
                </div>
              </div>
              <div className="win-dialog-buttons">
                <button className="win-button" onClick={() => setErrorDialog(null)}>
                  OK
                </button>
              </div>
            </div>
          )}

          {/* Loading Dialog */}
          {showLoadingWindow && (
            <div
              className="win-window"
              style={{
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: 300,
                zIndex: 99998,
              }}
            >
              <div className="win-title-bar">
                <div className="win-title-text">
                  <span className="win-icon-placeholder">🎯</span>
                  Loading...
                </div>
              </div>
              <div className="p-4">
                <div className="text-center mb-3 text-xs">
                  Loading 3D Pinball Space Cadet...
                </div>
                <div className="win-progress">
                  <div
                    className="win-progress-bar"
                    style={{ width: `${Math.min(loadingProgress, 100)}%` }}
                  />
                </div>
                <div className="text-center mt-2 text-xs text-gray-600">
                  {Math.min(Math.round(loadingProgress), 100)}%
                </div>
              </div>
            </div>
          )}

          {/* Start Menu */}
          {startMenuOpen && (
            <div className="win-start-menu" onClick={(e) => e.stopPropagation()}>
              <div className="win-start-banner">
                <span className="win-start-banner-text">RetroOS 95</span>
              </div>
              <div className="win-start-items">
                {startMenuItems.map((item, i) =>
                  "separator" in item ? (
                    <div key={i} className="win-start-separator" />
                  ) : (
                    <div
                      key={i}
                      className="win-start-item"
                      onClick={() => {
                        item.action();
                        setStartMenuOpen(false);
                      }}
                    >
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {/* Taskbar */}
          <div className="win-taskbar">
            <button
              className={`win-start-btn ${startMenuOpen ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                setStartMenuOpen(!startMenuOpen);
              }}
            >
              <span style={{ fontSize: "14px" }}>🪟</span>
              <span>Start</span>
            </button>

            <div className="win-task-area">
              {windows.map((win) => (
                <button
                  key={win.id}
                  className={`win-task-btn ${
                    activeWindowId === win.id && !win.minimized ? "active" : ""
                  }`}
                  onClick={() => {
                    if (win.minimized) {
                      setWindows((prev) =>
                        prev.map((w) =>
                          w.id === win.id
                            ? { ...w, minimized: false, zIndex: zIndexCounter + 1 }
                            : w
                        )
                      );
                      setZIndexCounter((prev) => prev + 1);
                      setActiveWindowId(win.id);
                    } else if (activeWindowId === win.id) {
                      minimizeWindow(win.id);
                    } else {
                      focusWindow(win.id);
                    }
                  }}
                >
                  <span>{win.icon}</span>
                  <span className="overflow-hidden text-ellipsis">{win.title}</span>
                </button>
              ))}
            </div>

            <div className="win-systray">
              <span>🔊</span>
              <span>{currentTime}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
