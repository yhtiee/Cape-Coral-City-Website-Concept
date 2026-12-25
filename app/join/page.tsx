import { JoinForm } from "@/components/site/join-form";
import { Sponsor } from "@/components/site/sponsor";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("Join and tryouts", "Pick your spot on the pitch and register for tryouts, or put your business on the next poster.");

export default function Join() {
  return (
    <>
      <section className="on-canal gutter bg-canal pt-3 pb-6 text-ivory lg:pt-4 lg:pb-8">
        <JoinForm />
      </section>
      <Sponsor />
    </>
  );
}
