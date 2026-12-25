import { NumberMaker } from "@/components/site/number-maker";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("Make your number", "Pick a number and we cut it from the canals of Cape Coral.");

export default function NumberPage() {
  return <NumberMaker />;
}
