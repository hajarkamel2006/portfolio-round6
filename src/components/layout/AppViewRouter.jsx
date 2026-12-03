'use client'
import { journeySteps } from './JourneyStepper.jsx'
import PortfolioWorkspaceLayout from './PortfolioWorkspaceLayout.jsx'
import HomePageView from '../home/HomePageView.jsx'
import SourceSelectionView from '../source/SourceSelectionView.jsx'
import AnalysisLoadingScreen from '../analysis/AnalysisLoadingScreen.jsx'
import AnalysisResultsView from '../analysis/AnalysisResultsView.jsx'
import ContentEditorView from '../editor/ContentEditorView.jsx'
import CustomizePublishView from '../publish/CustomizePublishView.jsx'
import PostPublishSuccessView from '../publish/PostPublishSuccessView.jsx'
import UnpublishedShareView from '../publish/UnpublishedShareView.jsx'
import ExamplesGalleryModal from '../portfolio/ExamplesGalleryModal.jsx'
import HistoryDrawerOrView from '../portfolio/HistoryDrawerOrView.jsx'
import LivePreviewPanel from '../portfolio/LivePreviewPanel.jsx'

export default function AppViewRouter({ app }) {
  const { view, data, setData, activeRecord, navigate } = app
  const openPreview = () => app.setPreview({ data })
  if (view === 'home')
    return (
      <HomePageView navigate={navigate} startSource={app.startSource} onSample={app.openSample} />
    )
  if (view === 'examples')
    return (
      <ExamplesGalleryModal
        embedded
        onOpen={(profile) => app.setPreview({ data: profile, sample: true })}
        onUse={app.useExample}
      />
    )
  if (view === 'history')
    return (
      <HistoryDrawerOrView
        records={app.records}
        onView={app.setPreview}
        onEdit={app.editRecord}
        onDuplicate={app.duplicate}
        onDelete={app.setRemove}
        navigate={navigate}
      />
    )
  if (view === 'share') {
    if (activeRecord?.status === 'published')
      return (
        <PostPublishSuccessView
          record={{ ...activeRecord, data }}
          onView={app.setPreview}
          onEdit={() => navigate('content')}
          navigate={navigate}
        />
      )
    return (
      <UnpublishedShareView
        data={data}
        onPublish={() => navigate('customize')}
        onEdit={() => navigate('content')}
      />
    )
  }

  const stage = journeySteps.findIndex(([key]) => key === view)
  const onBack =
    stage > 1 && !app.analyzing ? () => navigate(journeySteps[stage - 1][0]) : undefined
  if (view === 'content')
    return (
      <ContentEditorView
        data={data}
        setData={setData}
        onContinue={() => navigate('customize')}
        onBack={onBack}
        onPreview={openPreview}
        saved={!!activeRecord}
        storageError={app.storageError}
      />
    )

  return (
    <PortfolioWorkspaceLayout
      onBack={onBack}
      preview={
        <LivePreviewPanel
          data={data}
          onOpen={openPreview}
          inspirational={view === 'source'}
          analyzing={app.analyzing}
          saved={!!activeRecord}
          storageError={app.storageError}
        />
      }
    >
      {view === 'source' && (
        <SourceSelectionView
          source={app.source}
          setSource={app.setSource}
          onAnalyze={app.analyze}
          error={app.error}
        />
      )}
      {view === 'analysis' &&
        (app.analyzing ? (
          <AnalysisLoadingScreen source={app.source} pending={app.pending} onComplete={app.completeAnalysis} />
        ) : (
          <AnalysisResultsView
            data={data}
            setData={setData}
            source={app.source}
            onContinue={() => navigate('content')}
          />
        ))}
      {view === 'customize' && (
        <CustomizePublishView
          data={data}
          setData={setData}
          records={app.records}
          currentId={app.activeId}
          onPublish={app.publish}
          error={app.error}
        />
      )}
    </PortfolioWorkspaceLayout>
  )
}
