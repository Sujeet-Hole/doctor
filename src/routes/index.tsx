import { createFileRoute } from "@tanstack/react-router";
import ClinicSite from "@/components/clinic/clinic-site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dr. Name | Obstetrician & Gynaecologist in Mumbai" },
      {
        name: "description",
        content:
          "Compassionate obstetric and gynaecological care for pregnancy, fertility, and every stage of a woman's health in Mumbai.",
      },
      { property: "og:title", content: "Dr. Name | Obstetrician & Gynaecologist in Mumbai" },
      {
        property: "og:description",
        content:
          "Compassionate obstetric and gynaecological care for pregnancy, fertility, and every stage of a woman's health in Mumbai.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ClinicSite,
});
