import RegionalServicePage from "@/components/RegionalServicePage";

export default function VidracariaZona({ zone }: { zone: "oeste" | "leste" | "sul" }) {
  return <RegionalServicePage zone={zone} kind="vidracaria" />;
}