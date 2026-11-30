import type { Metadata } from 'next';
import { buildPaginatedMetadata } from '@/lib/seo';
import SearchPageClient from './SearchPageClient';

type PageProps = {
  searchParams: { page?: string; q?: string };
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const parsedPage = Number.parseInt(searchParams.page ?? '', 10);
  const currentPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const query = searchParams.q ?? '';
  const totalPages = 20;

  return buildPaginatedMetadata({
    title: query ? `Search: ${query}` : 'Search Courses',
    description: query
      ? `Search results for "${query}". Find courses across tailoring, baking, photography, and more.`
      : 'Search for courses across all categories. Learn practical skills from expert instructors.',
    basePath: '/search',
    currentPage,
    totalPages,
  });
}

export default function SearchPage() {
  return <SearchPageClient />;
}
