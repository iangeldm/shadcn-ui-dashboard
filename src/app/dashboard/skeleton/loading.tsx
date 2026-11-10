import { Card, CardFooter, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  const data = "123456789".split("")

  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
      {data.map((item) => (
        <Card key={item}>
          <CardHeader className="flex-row">
            <Skeleton className="mr-2 h-10 w-10 rounded-full" />
          </CardHeader>

          <div className="flex-grow flex-col p-5">
            <Skeleton className="mb-2 h-4 w-1/2" />
            <Skeleton className="h-3 w-full" />
          </div>

          <CardFooter className="flex justify-end">
            <Skeleton className="h-8 w-20" />
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
