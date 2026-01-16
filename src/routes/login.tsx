import { createFileRoute, redirect } from '@tanstack/react-router'
import { Lock } from 'lucide-react'

import { LoginForm } from '@/features/auth/ui/LoginForm'
import { getTokenFromStorage } from '@/shared/lib/utils'

export const Route = createFileRoute('/login')({
  component: LoginPage,
  beforeLoad: async () => {
    if (getTokenFromStorage()) {
      throw redirect({ to: '/employees' })
    }
  },
})

function LoginPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-900 px-4 py-12">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-blue-500/30 blur-3xl" />
        <div
          className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl"
          style={{ animationDelay: '1s' }}
        />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center">
          <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-blue-500 to-indigo-600 shadow-2xl">
            <Lock className="h-10 w-10 text-white" />
          </div>
          <h1 className="mb-2 bg-linear-to-r from-blue-400 to-indigo-400 bg-clip-text text-4xl font-black text-transparent">
            Welcome Back
          </h1>
          <p className="text-lg text-slate-300">Sign in to your admin account</p>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-700/50 bg-slate-800/60 p-8 shadow-2xl backdrop-blur-2xl">
          <LoginForm />
        </div>

        <div className="mt-8 text-center">
          <div className="rounded-xl border border-slate-700/30 bg-slate-800/40 p-4 backdrop-blur">
            <p className="mb-2 text-xs font-medium text-slate-300">
              Demo Account:
            </p>
            <p className="text-xs text-slate-400">
              <span className="font-mono text-blue-300">
                admin@example.com
              </span>
              {' / '}
              <span className="font-mono text-blue-300">password123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
