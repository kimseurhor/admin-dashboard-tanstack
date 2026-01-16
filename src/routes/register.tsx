import { createFileRoute, redirect } from '@tanstack/react-router'
import { UserPlus } from 'lucide-react'

import { RegisterForm } from '@/features/auth/ui/RegisterForm'
import { getTokenFromStorage } from '@/shared/lib/utils'

export const Route = createFileRoute('/register')({
  component: RegisterPage,
  beforeLoad: async () => {
    if (getTokenFromStorage()) {
      throw redirect({ to: '/employees' })
    }
  },
})

function RegisterPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-900 px-4 py-12">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-emerald-500/30 blur-3xl" />
        <div
          className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-teal-500/30 blur-3xl"
          style={{ animationDelay: '1s' }}
        />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center">
          <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-500 to-teal-600 shadow-2xl">
            <UserPlus className="h-10 w-10 text-white" />
          </div>
          <h1 className="mb-2 bg-linear-to-r from-emerald-400 to-teal-400 bg-clip-text text-4xl font-black text-transparent">
            Create Account
          </h1>
          <p className="text-lg text-slate-300">
            Join us and start managing your team
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-700/50 bg-slate-800/60 p-8 shadow-2xl backdrop-blur-2xl">
          <RegisterForm />
        </div>
      </div>
    </div>
  )
}

