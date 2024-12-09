import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/newRecord')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/newRecord"!</div>
}
