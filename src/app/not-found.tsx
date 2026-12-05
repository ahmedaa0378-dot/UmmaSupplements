import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="text-[14px] text-brass-ink">Page not found</p>
      <h1 className="mt-3 text-[48px] leading-[1.05] md:text-[80px]">This page has moved or never existed.</h1>
      <p className="mt-5 max-w-[46ch] text-lg text-muted">Try the shop, the collagen guide or help instead.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/shop" className="btn btn-primary">
          Go to the shop
        </Link>
        <Link href="/collagen-guide" className="btn btn-outline">
          Read the collagen guide
        </Link>
        <Link href="/help" className="btn btn-outline">
          Get help
        </Link>
      </div>
    </section>
  );
}
