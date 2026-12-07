import type { Metadata } from 'next';
import Link from 'next/link';
import CaseStudyImage from '@/app/components/CaseStudyImage';

export const metadata: Metadata = {
  title: 'SPUN Smart Upload | Wida Putri',
  description: 'A product design case study on making visa document uploads faster and easier for individuals and families.',
};

export default function SpunSmartUploadPage() {
  return (
    <div id="top" className="portfolio-shell portfolio-shell--case-study">
      <main className="case-study-content">
        <nav className="case-study-nav mono-font mb-10 flex flex-wrap items-center justify-between gap-4 text-sm">
          <Link href="/#works" className="underline underline-offset-4">← ALL CASE STUDIES</Link>
        </nav>

        <article className="case-study-article flex flex-col gap-16 max-[640px]:gap-12">
          <header className="flex flex-col gap-8">
            <figure className="case-study-bleed case-study-logo">
              <CaseStudyImage
                src="/figma-assets/spun-case-study-01-logo.png"
                alt="SPUN logo"
                width={792}
                height={272}
                priority
                unoptimized
                sizes="100vw"
                className="h-auto w-full"
              />
            </figure>
            <div className="flex flex-col gap-5">
              <p className="mono-font text-sm text-[#8f8f8f]">PRODUCT DESIGN · CASE STUDY · 5 MIN READ</p>
              <h1 className="mono-font text-5xl leading-[1.05] max-[640px]:text-4xl">How I Reduced a 100+ Click Flow to Just 3 Clicks</h1>
            </div>
          </header>

          <blockquote className="case-study-intro design-font border-l-2 border-[#ff6b22] pl-6 text-2xl leading-relaxed max-[640px]:text-xl">
            During my 8-month Product Designer Internship at SPUN, this is one of many memorable projects that I worked on for their platform.
          </blockquote>

          <section className="flex flex-col gap-5">
            <p className="mono-font text-sm text-[#f55219]">01 / ABOUT SPUN</p>
            <h2 className="mono-font text-3xl">About SPUN</h2>
            <p className="design-font text-lg leading-relaxed">
              Visa applications are notorious for being <strong>opaque, paper-heavy, and anxiety-inducing</strong>. SPUN aims to solve this friction by digitizing the entire workflow. Through a dashboard, SPUN removes the guesswork from the equation. By offering a <strong>“fully-handled” service model</strong> complete with expert guidance and real-time tracking, SPUN provides users with <strong>transparency and reliability</strong>, effectively acting as a personal digital consultant for visas.
            </p>
          </section>

          <section className="flex flex-col gap-5">
            <p className="mono-font text-sm text-[#f55219]">02 / PREVIOUS STATE</p>
            <h2 className="mono-font text-3xl">Previous State</h2>
            <p className="design-font text-lg leading-relaxed">
              At the time, the only way to upload your documents to then be reviewed, approved, and submitted to the authorities by SPUN’s agents is to upload it one-by-one via this page:
            </p>
            <figure className="case-study-bleed bg-[#ffede3]">
              <CaseStudyImage
                src="/figma-assets/spun-case-study-02-previous-state.png"
                alt="Previous SPUN application flow, showing separate document uploads and confirmations"
                width={5383}
                height={2156}
                sizes="100vw"
                className="h-auto w-full"
              />
            </figure>
            <p className="design-font text-lg leading-relaxed">
              You could imagine the flow: click upload, upload one file, click confirm, <strong>do it again for 36 other documents</strong>.
            </p>
            <p className="design-font text-lg leading-relaxed">
              Now, if that’s not bad enough, imagine you are travelling with your family and you’re in charge of everybody’s documents. This process of uploading everybody’s documents <strong>could take hours</strong>.
            </p>
            <h3 className="mono-font text-2xl">Problems</h3>
            <ul className="design-font grid list-disc gap-3 pl-6 text-lg leading-relaxed">
              <li>Users are <strong>spending too much time</strong> uploading documents.</li>
              <li>Delays in document uploads result in <strong>delays in submitting the visa application</strong>.</li>
              <li>User frustration (“Why is this <strong>taking longer</strong> than if I just <strong>sent all my files to another Visa agent?</strong>”).</li>
            </ul>
          </section>

          <section className="flex flex-col gap-5 border-t border-[#d9d9d9] pt-10">
            <p className="mono-font text-sm text-[#f55219]">03 / GOAL AND PERSONAS</p>
            <h2 className="mono-font text-3xl">Goal</h2>
            <p className="design-font text-lg leading-relaxed">
              <strong>To maximize efficiency by introducing bulk-upload capabilities.</strong> We aimed to minimize the clicks required per document, thereby significantly <strong>reducing Time on Task</strong> and <strong>eliminating the “upload fatigue”</strong> that caused delays in visa processing.
            </p>
            <h2 className="mono-font mt-4 text-3xl">Personas</h2>
            <p className="design-font text-lg leading-relaxed">There were 2 distinct personas in mind when synthesizing this feature:</p>
            <div className="grid grid-cols-2 gap-5 max-[640px]:grid-cols-1">
              <div className="border-l-2 border-[#ff6b22] pl-5">
                <h3 className="mono-font mb-2 text-xl">Solo traveler</h3>
                <p className="design-font text-lg leading-relaxed">Wants to get their visa ASAP for peace-of-mind.</p>
              </div>
              <div className="border-l-2 border-[#ff6b22] pl-5">
                <h3 className="mono-font mb-2 text-xl">Mom of 3</h3>
                <p className="design-font text-lg leading-relaxed">Is travelling with her whole family and has to take care of dad’s and her 3 kids’ visas.</p>
              </div>
            </div>
            <p className="design-font text-lg leading-relaxed">The core difference is the <strong>amount of work</strong> the user experiences — are they uploading documents for themselves or a group of people?</p>
          </section>

          <section className="flex flex-col gap-5 border-t border-[#d9d9d9] pt-10">
            <p className="mono-font text-sm text-[#f55219]">04 / PROPOSED SOLUTION</p>
            <h2 className="mono-font text-3xl">Proposed Solution</h2>
            <p className="design-font text-lg leading-relaxed">
              The idea is to create a giant bucket where users can just drag and drop their documents into. However, if we <em>just</em> do this, the operations team will be the one spending hours trying to organize the documents. Therefore, we need a way to <strong>automatically organize the documents into tidy containers</strong>. This is what Smart Upload is at its core.
            </p>
            <p className="design-font text-lg leading-relaxed">We broke it down to 2 core experiences:</p>
            <ul className="design-font grid list-disc gap-3 pl-6 text-lg leading-relaxed">
              <li><strong>Individual Smart Upload</strong>: Bulk upload 1 person’s documents</li>
              <li><strong>Group Smart Upload</strong>: Bulk upload 2+ individuals’ documents</li>
            </ul>
            <p className="design-font text-lg leading-relaxed">This is done to cover all bases. However, we also need to make sure the group experience scales, not only for small groups but for large orders.</p>
            <p className="design-font text-lg leading-relaxed">Of course, this idea came with a couple of concerns:</p>
            <ul className="design-font grid list-disc gap-3 pl-6 text-lg leading-relaxed">
              <li>Inaccurate predictions/classifications → Only show <strong>confident</strong> classifications &amp; make sure that users are able to <strong>review and make changes</strong> to the classifications that the AI made.</li>
              <li>Bulk actions produces bulk errors → Clear error handling of file uploads.</li>
              <li>Black-box anxiety → We need <strong>prominent status visibility</strong> to reassure that the documents are processing and no errors are happening. We also need a <strong>‘timeout’ period</strong> to handle potential connection lags gracefully, ensuring the system prompts the user to retry rather than leaving them stuck on a frozen screen.</li>
            </ul>
          </section>

          <section className="flex flex-col gap-5">
            <p className="mono-font text-sm text-[#f55219]">05 / PROPOSED FLOW</p>
            <h2 className="mono-font text-3xl">Proposed Flow</h2>
            <p className="design-font text-lg leading-relaxed">
              The flow takes the user from a bulk action to a granular review. Once the user triggers the <strong>Smart Upload</strong>, they dump their files into the system. We then pause for a <strong>File Confirmation</strong> — a quick sanity check to ensure the right files were added.
            </p>
            <figure className="case-study-bleed bg-[#111]">
              <CaseStudyImage
                src="/figma-assets/spun-case-study-03-proposed-flow.png"
                alt="Smart Upload flow: start upload, bulk add files, confirm, process, review classifications, and return to the application"
                width={4872}
                height={808}
                sizes="100vw"
                className="h-auto w-full"
              />
            </figure>
            <p className="design-font text-lg leading-relaxed">
              While the system processes the documents (represented by a clear <strong>Loading State</strong> to manage expectations), the backend sorts the files. Finally, the user lands on the <strong>Classification Review</strong>, where they have the final say on the AI’s sorting before returning to the main application detail to show that the classification succeeded.
            </p>
          </section>

          <section className="flex flex-col gap-5 border-t border-[#d9d9d9] pt-10">
            <p className="mono-font text-sm text-[#f55219]">06 / INDIVIDUAL VS. GROUP</p>
            <h2 className="mono-font text-3xl">Individual Smart Upload vs. Group Smart Upload</h2>
            <p className="design-font text-lg leading-relaxed">When designing these 2 “paths” there are some key differences:</p>
            <ul className="design-font grid list-disc gap-3 pl-6 text-lg leading-relaxed">
              <li><strong>Entry point:</strong> It makes sense for the individual entry point to be in an individual application and for the group entry point in the group view.</li>
              <li><strong>Classifying mechanism:</strong>
                <ul className="mt-3 grid list-[circle] gap-3 pl-6">
                  <li>For individual documents, you only need to differentiate <strong>what document</strong> each file is → passport, bank statement, etc.</li>
                  <li>For group documents, initially we thought that there are 3 layers: <strong>what the document is, who it belongs to, and which application it’s for</strong> (ex: to complete documents for a UK visa or a passport application add-on). We then realized that it doesn’t matter which application it’s for, if it applies to the document slot for the visa then it should apply to the add-on (if it doesn’t, there’s a problem with our document management), so we <strong>simplified it to the former two</strong>. Additionally, we accounted for <strong>Shared Documents</strong>. Since items like Family Cards or Travel Itineraries belong to the entire group, the classification system was built to support assigning a single file to multiple owners simultaneously.</li>
                </ul>
              </li>
            </ul>
          </section>

          <section className="flex flex-col gap-5">
            <p className="mono-font text-sm text-[#f55219]">07 / HI-FI</p>
            <h2 className="mono-font text-3xl">Hi-Fi</h2>
            <figure className="case-study-bleed bg-[#ffede3]">
              <CaseStudyImage
                src="/figma-assets/spun-case-study-04-smart-upload.png"
                alt="Smart Upload interface states, from bulk drag-and-drop through file processing and editable classification review"
                width={5383}
                height={2156}
                sizes="100vw"
                className="h-auto w-full"
              />
            </figure>
          </section>

          <section className="flex flex-col gap-5 border-t border-[#d9d9d9] pt-10">
            <p className="mono-font text-sm text-[#f55219]">08 / OUTCOME</p>
            <h2 className="mono-font text-3xl">Outcome</h2>
            <ul className="design-font grid list-disc gap-3 pl-6 text-lg leading-relaxed">
              <li><strong>Increased Efficiency:</strong> We successfully <strong>reduced document preparation time for group orders by xx%</strong>, validating our hypothesis that “upload fatigue” was a bottleneck in the user journey.</li>
              <li><strong>Reduced Friction:</strong> By moving from a one-by-one upload model to a bulk drag-and-drop interface, we significantly decreased the number of clicks required to complete an application.</li>
            </ul>
          </section>

          <section className="flex flex-col gap-5 border-t border-[#d9d9d9] pt-10">
            <p className="mono-font text-sm text-[#f55219]">09 / REFLECTION</p>
            <h2 className="mono-font text-3xl">Reflection</h2>
            <ul className="design-font grid list-disc gap-3 pl-6 text-lg leading-relaxed">
              <li>During this project, I personally had to learn to step back and look at the big picture a lot. I noticed that I tend to focus on details, which led me to the biggest ‘Duh’ moment → My PM pointed out that there’s no way to see what documents you need to upload when you’re just entering the Smart Upload suite during the early iterations of this project.</li>
              <li>Scalability matters, designing for the ‘edge case’ is designing for everyone.</li>
              <li>This was one of the first projects I contributed to that had AI interactions and through it I started to learn nuances and design patterns for AI technology. It’s an exciting topic to explore!</li>
            </ul>
          </section>

          <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#d9d9d9] pt-8">
            <Link href="/#works" className="mono-font underline underline-offset-4">← BACK TO ALL CASE STUDIES</Link>
          </footer>
        </article>
      </main>
    </div>
  );
}