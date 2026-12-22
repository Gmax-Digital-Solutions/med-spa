import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <>
      <main id="main" className="bg-mist">
        <Header />
        <div className="wrap pt-[clamp(56px,8vw,120px)] pb-[clamp(72px,10vw,160px)]">
          <h1 className="max-w-[8em] text-page">This page has moved on.</h1>
          <p className="mt-7 mb-8 max-w-[28em] text-lead">
            The link may be old. Everything else is where you left it.
          </p>
          <ButtonLink href="/">Go to the home page</ButtonLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
