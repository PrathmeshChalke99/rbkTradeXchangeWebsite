/**
 * The webinar is a standalone landing page: no site header or footer, so the visitor has one job.
 */
export default function WebinarLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" className="relative isolate overflow-x-clip bg-white text-[#162447]">
      {children}
    </main>
  );
}
