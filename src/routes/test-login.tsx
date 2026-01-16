import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/test-login')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/test-login"!</div>
}
