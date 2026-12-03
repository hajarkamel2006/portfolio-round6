'use client'
import ContentEditorControls from './ContentEditorControls.jsx'
import LivePreviewPanel from '../portfolio/LivePreviewPanel.jsx'
import PortfolioWorkspaceLayout from '../layout/PortfolioWorkspaceLayout.jsx'

// This view owns the split screen; both sides receive the same active portfolio.
export default function ContentEditorView({
  data,
  setData,
  onContinue,
  onBack,
  onPreview,
  saved,
  storageError,
}) {
  return (
    <PortfolioWorkspaceLayout
      onBack={onBack}
      preview={
        <LivePreviewPanel
          data={data}
          onOpen={onPreview}
          saved={saved}
          storageError={storageError}
        />
      }
    >
      <ContentEditorControls data={data} setData={setData} onContinue={onContinue} />
    </PortfolioWorkspaceLayout>
  )
}
