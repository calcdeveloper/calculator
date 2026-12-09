"use client";

import Link from "next/link";
import { marked } from "marked";
import { calculators } from "@/utils/calculatorData";

export default function BlogPost({ postData }) {
  const htmlContent = marked.parse(postData.content);

  const categoryId = postData.category ? postData.category.toLowerCase() : null;
  const relatedCalculators = categoryId 
    ? calculators.filter(calc => calc.category === categoryId)
    : [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 min-h-screen text-calc-darkGray">
      <div className="mb-8">
        <Link 
          href="/blog" 
          className="inline-flex items-center text-sm text-calc-green hover:text-calc-green/80 transition-colors mb-6"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
          </svg>
          Back to Blog
        </Link>
        
        {postData.category && (
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-calc-green/10 text-calc-green text-xs font-semibold rounded-full">
              {postData.category}
            </span>
          </div>
        )}
        
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-calc-darkGray leading-tight">
          {postData.title}
        </h1>
        
        <div className="flex items-center text-sm text-gray-500 mb-8 pb-8 border-b border-calc-lightGray">
          <time dateTime={postData.date}>{postData.date}</time>
        </div>
      </div>

      <article 
        className="markdown-body text-gray-700 leading-relaxed space-y-6 
          [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-calc-darkGray [&>h2]:mt-10 [&>h2]:mb-4
          [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-calc-darkGray [&>h3]:mt-8 [&>h3]:mb-3
          [&>p]:mb-4
          [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul>li]:mb-2
          [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol>li]:mb-2
          [&>a]:text-calc-green [&>a]:underline hover:[&>a]:text-calc-green/80
          [&>blockquote]:border-l-4 [&>blockquote]:border-calc-green [&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:text-gray-600
          [&>hr]:my-8 [&>hr]:border-calc-lightGray
          [&>pre]:bg-gray-100 [&>pre]:p-4 [&>pre]:rounded-lg [&>pre]:overflow-x-auto
          [&>code]:bg-gray-100 [&>code]:px-1 [&>code]:py-0.5 [&>code]:rounded
          [&>table]:w-full [&>table]:border-collapse [&>table]:my-6 [&>table]:text-sm [&>table]:border [&>table]:border-calc-lightGray [&>table]:block [&>table]:overflow-x-auto
          [&_thead]:bg-calc-green [&_thead]:text-white
          [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:font-semibold [&_th]:border-b [&_th]:border-calc-lightGray
          [&_td]:px-4 [&_td]:py-3 [&_td]:border-b [&_td]:border-calc-lightGray [&_tr:nth-child(even)]:bg-gray-50"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />

      {relatedCalculators.length > 0 && (
        <div className="mt-16 p-8 border border-gray-100 rounded-xl bg-gray-50/50">
          <h2 className="text-2xl font-bold text-calc-darkGray mb-6">
            Explore Other {postData.category} Calculators
          </h2>
          <div className="flex flex-wrap gap-3">
            {relatedCalculators.map((calc, index) => (
              <Link
                key={index}
                href={calc.path}
                className="inline-flex items-center px-4 py-2 border border-gray-200 bg-white rounded-md text-sm font-medium text-gray-700 hover:border-gray-300 hover:shadow-sm transition-all"
              >
                {calc.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
