"use client";

import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import RelatedFinanceCalculators from "./RelatedFinanceCalculators";

/**
 * Shared layout shell for custom interactive calculators so their breadcrumbs,
 * header, card container, and SEO content wrapper match CalculatorClient.jsx.
 */
export default function CustomCalculatorShell({
  category,
  calculator,
  config,
  leftPanel,
  rightPanel,
  children,
}) {
  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = `/calculator/${category}`;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 min-h-screen">
      <div className="mb-8 sm:mb-10 border-b border-calc-lightGray pb-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center flex-wrap gap-2 text-sm text-calc-gray mb-4"
        >
          <Link href="/" className="hover:text-calc-green transition-colors">
            Home
          </Link>
          <ChevronRight size={14} className="text-gray-400" />
          <Link
            href="/calculator"
            className="hover:text-calc-green transition-colors"
          >
            Calculators
          </Link>
          <ChevronRight size={14} className="text-gray-400" />
          <Link
            href={`/calculator/${category}`}
            className="hover:text-calc-green transition-colors capitalize"
          >
            {category} Calculators
          </Link>
          <ChevronRight size={14} className="text-gray-400" />
          <span className="text-calc-black font-semibold truncate">
            {config.name}
          </span>
        </nav>

        <div className="flex items-center gap-4 mb-4">
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-calc-green/10 text-calc-green border border-calc-green/20 rounded-lg hover:bg-calc-green hover:text-calc-white transition-all duration-200 font-medium text-sm sm:text-base"
          >
            <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
            Back
          </button>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-calc-black mb-4 break-words">
          {config.name}
        </h1>
        <p className="text-base sm:text-lg text-calc-gray leading-relaxed">
          {config.description}
        </p>
      </div>

      <div className="bg-calc-white rounded-2xl border border-calc-lightGray shadow-sm overflow-hidden mb-8 sm:mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          <div className="p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-calc-lightGray space-y-6">
            {leftPanel}
          </div>
          <div className="p-6 sm:p-8 bg-calc-white/30 flex min-w-0 flex-col items-center">
            {rightPanel}
          </div>
        </div>
      </div>

      <div className="prose max-w-none text-calc-darkGray bg-calc-white p-6 sm:p-8 rounded-2xl border border-calc-lightGray mt-6 sm:mt-8">
        {children}
        <RelatedFinanceCalculators
          category={category}
          currentCalculatorId={calculator}
        />
      </div>
    </div>
  );
}
