export function LoadingSpinner() {
  return (
    <div className="flex min-h-[200px] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#A8FF3E]/30 border-t-[#A8FF3E]" />
    </div>
  );
}
