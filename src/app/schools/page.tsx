import { PageContainer } from "@/components/layout/PageContainer";
import { Navbar } from "@/components/layout/Navbar";
import SchoolForm from "@/components/forms/SchoolForm";

export default function SchoolsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen">
      <PageContainer className="py-10 md:py-20">
        <header className="max-w-3xl mx-auto text-center mb-10 md:mb-16">
          <h1 className="font-fjalla text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider sm:tracking-widest mb-4 md:mb-6">Contact Us</h1>
          <p className="font-libre text-base sm:text-lg text-gray-700">Would your school benefit from one of our programs? We would love to hear from you.</p>
          <p className="font-libre text-base sm:text-lg text-gray-700 mt-3">Please complete the form below.</p>
        </header>
        <SchoolForm />
      </PageContainer>
      </main>
    </>
  );
}
