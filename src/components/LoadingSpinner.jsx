export default function LoadingSpinner({ className = '' }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="w-8 h-8 border-2 border-emerald-600 dark:border-emerald-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
}
