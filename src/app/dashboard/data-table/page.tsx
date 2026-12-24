import { columns } from "@/features/payments/components/columns"
import { DataTable } from "@/features/payments/components/data-table"
import { Payment, payments } from "@/features/payments/data/payments.data"

async function getData(): Promise<Payment[]> {
  return payments
}

export default async function DemoPage() {
  const data = await getData()

  return (
    <div className="container mx-auto py-10">
      <DataTable
        columns={columns}
        data={data}
      />
    </div>
  )
}
