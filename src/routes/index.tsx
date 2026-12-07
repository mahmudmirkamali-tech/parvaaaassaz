import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Companion } from "@/components/companion";
import { useFamily } from "@/lib/store";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  useEffect(() => {
    void Promise.resolve(useFamily.persist.rehydrate());
  }, []);
  return <Companion />;
}