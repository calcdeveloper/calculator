import BlogPost from "../../../views/BlogPost";
import { getPostData, getAllPostSlugs } from "@/lib/blog";
import { createPageMetadata, createBreadcrumbSchema } from "@/utils/seo";
import { absoluteUrl, SITE_NAME, SITE_URL } from "@/config/site";
import { notFound } from "next/navigation";

export const dynamicParams = false;
export const dynamic = "force-static";

export async function generateStaticParams() {
  const posts = getAllPostSlugs();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const postData = getPostData(slug);

  if (!postData) {
    return createPageMetadata({
      title: "Post Not Found - ToolsWizard",
      description: "The blog post you are looking for does not exist.",
      path: `/blog/${slug}`,
    });
  }

  return createPageMetadata({
    title: postData.title,
    description: postData.description,
    path: `/blog/${slug}`,
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const postData = getPostData(slug);

  if (!postData) {
    notFound();
  }

  const blogPath = `/blog/${slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: postData.title,
    description: postData.description,
    datePublished: postData.date,
    dateModified: postData.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(blogPath),
    },
    url: absoluteUrl(blogPath),
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.png"),
      },
    },
    ...(postData.category ? { articleSection: postData.category } : {}),
    ...(postData.image ? { image: absoluteUrl(postData.image) } : {}),
  };

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: postData.title, path: blogPath },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([articleSchema, breadcrumbSchema]),
        }}
      />
      <BlogPost postData={postData} />
    </>
  );
}
