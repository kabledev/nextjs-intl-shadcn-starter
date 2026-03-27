import { Localize } from "@/components/common/localize"
import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <>
      <div className="min-h-screen">
        <Localize />
        <h1 className="text-2xl font-bold">Lorem ipsum dolor sit.</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo laborum ab saepe vero hic dolorum cum, suscipit, mollitia impedit
          totam accusantium labore quos quaerat nesciunt, doloribus nulla iusto nisi sunt!
        </p>
      </div>
    </>
  )
}
