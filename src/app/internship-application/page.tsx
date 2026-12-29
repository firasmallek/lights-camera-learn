import InternshipForm from "@/components/forms/InternshipForm";
import { PageContainer } from "@/components/layout/PageContainer";
import { Navbar } from "@/components/layout/Navbar";

export default function InternshipApplicationPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen">
      <PageContainer className="py-10 md:py-20">
        <header className="max-w-4xl mx-auto mb-10 md:mb-16 text-center">
          <h1 className="font-fjalla text-2xl sm:text-4xl md:text-5xl uppercase tracking-wider sm:tracking-widest mb-6 md:mb-8 leading-tight">
            Local &amp; International Internship Program Application
          </h1>
          <ol className="font-libre text-sm sm:text-base text-left max-w-2xl mx-auto space-y-2 text-gray-700 list-decimal list-inside break-words">
            <li>Fill out this form and submit.</li>
            <li>Next, say hi and send your resume to contact@lightscameralearn.org.</li>
            <li>Check your inbox. We&apos;ll be in touch.</li>
            <li>Follow us on Instagram and Facebook using the links at the bottom of the page.</li>
          </ol>
        </header>
        <InternshipForm />
      </PageContainer>
      </main>
    </>
  );
}
