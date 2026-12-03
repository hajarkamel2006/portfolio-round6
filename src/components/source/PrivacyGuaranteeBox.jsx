import Icon from '../shared/Icon.jsx'

export default function PrivacyGuaranteeBox() {
  return (
    <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50/70 p-5">
      <div className="flex items-center gap-2 text-[13px] font-semibold text-emerald-800">
        <Icon name="shield" size={18} />
        Your work. Your privacy. Always.
      </div>
      <div className="mt-3 grid gap-3 text-[12px] leading-6 sm:grid-cols-2">
        <div>
          <strong className="font-semibold text-emerald-700">PUBLIC DATA ONLY · READ-ONLY</strong>
          <p className="mt-1 text-emerald-800/70">
            Public repositories, languages, and commit activity.
          </p>
        </div>
        <div>
          <strong className="font-semibold text-emerald-700">NEVER ACCESSED</strong>
          <p className="mt-1 text-emerald-800/70">
            Private repositories, passwords, emails, or write access.
          </p>
        </div>
      </div>
      <p className="mt-3 border-t border-emerald-100 pt-3 text-[11px] leading-5 text-emerald-700/70">
        Your CV text is read in your browser. When AI is enabled, that text is sent once to Google
        Gemini (free tier) to structure your portfolio; otherwise it never leaves your browser. For
        GitHub, only your public profile and public repositories are requested. We never add details
        you did not provide.
      </p>
    </div>
  )
}
