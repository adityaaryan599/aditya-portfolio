'use client';

import { Printer } from 'lucide-react';

export default function PrintButton() {
  return (
    <button
      type="button"
      className="primary-btn resume-print-btn"
      onClick={() => window.print()}
    >
      <Printer size={16} aria-hidden="true" />
      Print / Save as PDF
    </button>
  );
}
