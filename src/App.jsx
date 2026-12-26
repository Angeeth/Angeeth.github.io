import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BootScreen from './components/BootScreen';
import TopStatusBar from './components/TopStatusBar';
import SidebarNav from './components/SidebarNav';
import ActivityLog from './components/ActivityLog';
import TimelineMonitor from './components/TimelineMonitor';
import NotificationStack from './components/NotificationStack';
import FloatingWindow from './components/FloatingWindow';
import TvaTerminal from './components/TvaTerminal';
import StandardView from './components/StandardView';
import VariantProfile from './components/modules/VariantProfile';
import ProjectArchives from './components/modules/ProjectArchives';
import ProjectDetailModal from './components/modules/ProjectDetailModal';
import TechnicalAnalysis from './components/modules/TechnicalAnalysis';
import MissionRecords from './components/modules/MissionRecords';
import ResumeDatabase from './components/modules/ResumeDatabase';
import TemporalComms from './components/modules/TemporalComms';
import { playTone } from './utils/sound';

const STORAGE_SOUND = 'tva-portfolio-sound';

export default function App() {
  const [booted, setBooted] = useState(false);
  const [viewMode, setViewMode] = useState('standard');
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_SOUND) === 'true';
    } catch {
      return false;
    }
  });

  const [activeModule, setActiveModule] = useState('monitor');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [windows, setWindows] = useState([]);
  const zCounter = useRef(60);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SOUND, String(soundEnabled));
    } catch {
      // ignore
    }
  }, [soundEnabled]);

  const notify = useCallback(
    (code, message) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setNotifications((prev) => [...prev.slice(-1), { id, code, message }]);
      playTone('notify', soundEnabled);
      window.setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
      }, 3000);
    },
    [soundEnabled]
  );

  const dismissNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleSelectModule = useCallback(
    (modId) => {
      setActiveModule(modId);
      playTone('click', soundEnabled);
    },
    [soundEnabled]
  );

  // Draggable window management
  const focusWindow = useCallback((winId) => {
    zCounter.current += 1;
    setWindows((prev) => prev.map((w) => (w.id === winId ? { ...w, zIndex: zCounter.current } : w)));
  }, []);

  const openProjectWindow = useCallback((project) => {
    if (!project) return;
    const winId = `proj-${project.id}`;
    zCounter.current += 1;
    setWindows((prev) => {
      const exists = prev.find((w) => w.id === winId);
      if (exists) {
        return prev.map((w) =>
          w.id === winId ? { ...w, minimized: false, zIndex: zCounter.current } : w
        );
      }
      const offset = (prev.length % 4) * 24;
      return [
        ...prev,
        {
          id: winId,
          kind: 'project',
          code: project.branchId,
          title: project.name,
          project,
          minimized: false,
          maximized: false,
          zIndex: zCounter.current,
          defaultPos: {
            x: Math.min(240 + offset, Math.max(40, window.innerWidth - 780)),
            y: 72 + offset,
          },
        },
      ];
    });
  }, []);

  const openFloatingTerminal = useCallback(() => {
    const winId = 'floating-cli';
    zCounter.current += 1;
    setWindows((prev) => {
      const exists = prev.find((w) => w.id === winId);
      if (exists) {
        return prev.map((w) =>
          w.id === winId ? { ...w, minimized: false, zIndex: zCounter.current } : w
        );
      }
      return [
        ...prev,
        {
          id: winId,
          kind: 'terminal',
          code: 'CLI',
          title: 'Terminal',
          minimized: false,
          maximized: false,
          zIndex: zCounter.current,
          defaultPos: { x: Math.max(24, Math.min(220, window.innerWidth - 760)), y: 88 },
        },
      ];
    });
  }, []);

  const minimizeWindow = (winId) => {
    setWindows((prev) => prev.map((w) => (w.id === winId ? { ...w, minimized: true } : w)));
  };

  const restoreWindow = (winId) => {
    zCounter.current += 1;
    setWindows((prev) =>
      prev.map((w) => (w.id === winId ? { ...w, minimized: false, zIndex: zCounter.current } : w))
    );
  };

  const toggleMaximizeWindow = (winId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === winId ? { ...w, maximized: !w.maximized } : w))
    );
  };

  const closeWindow = (winId) => {
    setWindows((prev) => prev.filter((w) => w.id !== winId));
  };

  const switchToStandard = () => {
    setViewMode('standard');
    setBooted(false);
    playTone('click', soundEnabled);
  };

  const switchToTva = () => {
    setBooted(false);
    setViewMode('tva');
    playTone('boot', soundEnabled);
  };

  if (viewMode === 'standard') {
    return <StandardView onSwitchTva={switchToTva} />;
  }

  if (!booted) {
    return (
      <BootScreen
        soundEnabled={soundEnabled}
        onEnterTva={() => setBooted(true)}
      />
    );
  }

  const minimizedWindows = windows.filter((w) => w.minimized);

  return (
    <div className="relative flex min-h-screen w-full bg-[var(--tva-bg)] text-[var(--tva-text)] tva-grid-bg">
      <div className="tva-scanlines fixed inset-0 z-30" aria-hidden="true" />
      <div className="tva-scan-beam" aria-hidden="true" />

      <SidebarNav
        activeModule={activeModule}
        onSelectModule={handleSelectModule}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onSwitchStandard={switchToStandard}
      />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <TopStatusBar
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
          onSwitchStandard={switchToStandard}
          onToggleTerminal={openFloatingTerminal}
        />

        <main className="relative z-10 mx-auto w-full max-w-[1400px] flex-1 px-4 py-5 sm:px-6 sm:py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {activeModule === 'monitor' && (
                <TimelineMonitor
                  onOpenProject={openProjectWindow}
                  onSelectModule={handleSelectModule}
                  onOpenTerminal={openFloatingTerminal}
                />
              )}
              {activeModule === 'profile' && (
                <VariantProfile onSelectModule={handleSelectModule} />
              )}
              {activeModule === 'projects' && (
                <ProjectArchives onOpenProject={openProjectWindow} />
              )}
              {activeModule === 'skills' && <TechnicalAnalysis />}
              {activeModule === 'missions' && <MissionRecords />}
              {activeModule === 'resume' && <ResumeDatabase />}
              {activeModule === 'contact' && <TemporalComms onNotify={notify} />}
              {activeModule === 'terminal' && (
                <TvaTerminal
                  onSelectModule={handleSelectModule}
                  onOpenProject={openProjectWindow}
                  onSwitchStandard={switchToStandard}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <ActivityLog
          minimizedWindows={minimizedWindows}
          onRestoreWindow={restoreWindow}
        />
      </div>

      <AnimatePresence>
        {windows.map((win) => (
          <FloatingWindow
            key={win.id}
            id={win.id}
            title={win.title}
            code={win.code}
            zIndex={win.zIndex}
            minimized={win.minimized}
            maximized={win.maximized}
            defaultPos={win.defaultPos}
            onFocus={focusWindow}
            onMinimize={minimizeWindow}
            onToggleMaximize={toggleMaximizeWindow}
            onClose={closeWindow}
          >
            {win.kind === 'project' ? (
              <ProjectDetailModal project={win.project} />
            ) : (
              <TvaTerminal
                compact
                onSelectModule={handleSelectModule}
                onOpenProject={openProjectWindow}
                onSwitchStandard={switchToStandard}
              />
            )}
          </FloatingWindow>
        ))}
      </AnimatePresence>

      <NotificationStack notifications={notifications} onDismiss={dismissNotification} />
    </div>
  );
}
