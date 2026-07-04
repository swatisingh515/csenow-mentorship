import { PageBanner } from "@/components/site/PageBanner";
import { CurrentAffairsView } from "@/components/site/CurrentAffairsView";
import { getPosts } from "@/lib/queries";

export const dynamic = "force-dynamic";

const VALID_TABS = ["all", "ca", "editorial", "mcq", "pyq", "answer", "essay"];

export default async function CurrentAffairsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const initialTab = tab && VALID_TABS.includes(tab) ? tab : "all";

  let posts: Awaited<ReturnType<typeof getPosts>> = [];
  try {
    posts = await getPosts();
  } catch {
    posts = [];
  }

  return (
    <>
      <PageBanner
        chip="Daily Study Content"
        title="Current Affairs & Study Posts"
        subtitle="Daily CA, PYQ, MCQ, editorial analysis, answer writing & essay — posted by Avinash & Ankur."
      />
      <section className="sec">
        <div className="wrap">
          <CurrentAffairsView posts={posts} initialTab={initialTab} />
        </div>
      </section>
    </>
  );
}
