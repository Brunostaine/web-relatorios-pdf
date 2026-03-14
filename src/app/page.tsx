'use client';

import { useEffect, useState } from "react";
import { ReportTable } from "./components/report-table";
import { Button } from "@/components/ui/button";
import { generatePDF } from "./components/generate-pdf";

export default function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {

    async function laodData() {
      const res = await fetch("/api/reports");
      const json = await res.json();

      setData(json);
    }

    laodData()
  }, [])


  return (
    <main className="container mx-auto p-4">

      <h1 className="text-2xl font-bold mb-6">Relatório de Usuários</h1>

      <ReportTable data={data} />

      <div className="mt-6 ">
        <Button
          onClick={() => generatePDF(data)}
          className="cursor-pointer"
        >
          Gerar PDF
        </Button>
      </div>
    </main>
  );
}
