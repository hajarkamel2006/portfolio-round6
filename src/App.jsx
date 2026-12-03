'use client'
import { useRef } from 'react'
import usePortfolioApp from './hooks/usePortfolioApp.js'
import Navbar from './components/layout/Navbar.jsx'
import JourneyStepper from './components/layout/JourneyStepper.jsx'
import WorkspaceBackground from './components/layout/WorkspaceBackground.jsx'
import AppViewRouter from './components/layout/AppViewRouter.jsx'
import SiteFooter from './components/layout/SiteFooter.jsx'
import PortfolioPreviewModal from './components/portfolio/PortfolioPreviewModal.jsx'
import DeletePortfolioDialog from './components/portfolio/DeletePortfolioDialog.jsx'
import Toast from './components/shared/Toast.jsx'
import useScrollReveal from './hooks/useScrollReveal.js'

// App coordinates the journey. Feature components own their UI; the hook owns
// the active portfolio, theme, step, browser navigation, and localStorage sync.
export default function App({ initialView = 'home' }) {
  const app = usePortfolioApp(initialView)
  const motionRoot = useRef(null)
  useScrollReveal(motionRoot, app.view)

  return (
    <div ref={motionRoot} className="motion-app relative isolate min-h-screen text-slate-800">
      <WorkspaceBackground theme={app.theme} />
      <Navbar
        view={app.view}
        navigate={app.navigate}
        count={app.records.length}
        theme={app.theme}
        setTheme={app.changeTheme}
        openSection={app.openSection}
      />
      <JourneyStepper
        view={app.view}
        furthest={app.furthest}
        navigate={app.navigate}
        published={app.activeRecord?.status === 'published'}
      />
      {app.storageError && (
        <div
          role="alert"
          className="border-b border-amber-200 bg-amber-50 px-5 py-3 text-center text-[13px] leading-6 text-amber-800"
        >
          {app.storageError}
        </div>
      )}
      <main ref={app.main} tabIndex={-1} className="min-h-[70vh] outline-none">
        <div key={app.view} className="page-transition" data-page-view={app.view}>
          <AppViewRouter app={app} />
        </div>
      </main>
      <SiteFooter onHome={() => app.navigate('home')} />
      <Toast notice={app.notice} onDismiss={() => app.setNotice(null)} />
      <PortfolioPreviewModal
        preview={app.preview}
        onClose={app.closePreview}
        onUse={app.useExample}
        onEdit={app.editRecord}
      />
      <DeletePortfolioDialog
        record={app.remove}
        onClose={app.closeRemove}
        onConfirm={app.confirmRemove}
      />
    </div>
  )
}
