import { ReportUser } from "@/app/types/report"
import { NextResponse } from "next/server"

export async function GET() {

  const reports: ReportUser[] = [
    {
      id: 1,
      name: 'João Silva',
      email: 'joao@email.com',
      status: 'Ativo'
    },
    {
      id: 2,
      name: 'Maria Oliveira',
      email: 'maria@email.com',
      status: 'Inativo'
    },
    {
      id: 3,
      name: 'Pedro Santos',
      email: 'pedro@email.com',
      status: 'Ativo'
    }
  ]

  return NextResponse.json(reports)
}