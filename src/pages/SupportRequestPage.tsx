import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCatalog } from '../context/CatalogContext';
import { getPlatformByName } from '../data/platforms';
import { SupportWizard } from '../components/support/SupportWizard';
import { SeoHead } from '../components/ui/SeoHead';

export function SupportRequestPage() {
  const { platforms } = useCatalog();
  const [searchParams] = useSearchParams();
  const rawPlatform = searchParams.get('platform') ?? '';
  const rawProblem = searchParams.get('problem') ?? '';
  const matchedPlatform = getPlatformByName(rawPlatform, platforms);

  return (
    <>
      <SeoHead
        title="Submit a Support Request — Versee Tirtho"
        description="Complete the 5-step guided support request form to receive personalized digital guidance on WhatsApp from Versee Tirtho."
      />

      <div className="relative z-10 mx-auto max-w-[1040px] px-5 py-12 md:px-10 md:py-16">
        <div className="vt-slash-header mb-10 rounded-3xl p-6 sm:p-9">
          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#287BFF] uppercase">
              Guided Support Workflow
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              Submit a Support Request
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#A5A5A5]">
              Follow the five steps below to share your platform issue and active WhatsApp contact.
              Every submission receives a unique Reference ID.
            </p>
          </div>
        </div>

        <SupportWizard
          initialPlatform={matchedPlatform ? matchedPlatform.name : ''}
          initialProblem={rawProblem}
        />
      </div>
    </>
  );
}
