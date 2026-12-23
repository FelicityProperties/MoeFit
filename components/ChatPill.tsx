import Link from "next/link";

/**
 * The Felicity chat button, the same on all our sites: navy, a thin gold line, the FP emblem, the name in gold. Here it
 * opens the chat page the app already has. On phones the emblem alone, above the tab bar.
 */
export function ChatPill() {
  return (
    <Link
      href="/coach"
      className="fixed right-4 bottom-[calc(76px+env(safe-area-inset-bottom))] md:bottom-6 md:right-6 z-20 flex h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#D9B46A]/60 bg-[#0B1A33] text-sm text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B46A] max-md:w-[52px] md:pl-1.5 md:pr-4 print:hidden"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/felicity-emblem.png" alt="" width={38} height={38} className="shrink-0 rounded-full" />
      <span className="max-md:sr-only">
        <b className="font-semibold text-[#D9B46A]">Coach</b> · AI chat
      </span>
    </Link>
  );
}
