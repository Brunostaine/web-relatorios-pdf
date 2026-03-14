import jsPDF from "jspdf";
import { ReportUser } from "../types/report";

export function generatePDF(data: ReportUser[]) {

  const doc = new jsPDF()

  doc.setFontSize(18)
  doc.text('Relatório de Usuário', 20, 20)

  doc.setFontSize(12)

  let y = 40

  data.forEach((user) => {
    doc.text(`Nome: ${user.name}`, 20, y)
    doc.text(`Email: ${user.email}`, 20, y + 8)
    doc.text(`Status: ${user.status}`, 20, y + 16)

    y += 30
  })

  doc.save('relatorio.pdf')

}