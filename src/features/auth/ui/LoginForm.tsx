import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { ArrowRight, Lock, Mail } from 'lucide-react'
import { useForm } from 'react-hook-form'

import { useLogin } from '@/entities/auth/api/hooks'
import { LoginInput, LoginSchema } from '@/entities/auth/types'
import { Button } from '@/shared/ui/button/Button'
import {
  FormControl,
  FormField,
  FormLabel,
  FormMessage,
} from '@/shared/ui/form/Form'
import { Input } from '@/shared/ui/input/Input'

export const LoginForm = () => {
  const navigate = useNavigate()
  const loginMutation = useLogin()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(LoginSchema),
  })

  const onSubmit = async (data: LoginInput) => {
    loginMutation.mutate(data, {
      onSuccess: () => {
        navigate({ to: '/employees' })
      },
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <FormField>
        <FormLabel className="mb-3 block text-sm font-semibold text-slate-200">
          Email Address
        </FormLabel>
        <FormControl>
          <div className="group relative">
            <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition group-focus-within:text-blue-400" />
            <Input
              type="email"
              placeholder="admin@example.com"
              {...register('email')}
              className="h-12 border-slate-600/50 bg-slate-700/40 pl-12 text-slate-100 placeholder:text-slate-500 transition focus:border-blue-500/50 focus:bg-slate-700/60 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </FormControl>
        {errors.email && (
          <FormMessage className="mt-2 text-sm text-red-400">
            {errors.email.message}
          </FormMessage>
        )}
      </FormField>

      <FormField>
        <FormLabel className="mb-3 block text-sm font-semibold text-slate-200">
          Password
        </FormLabel>
        <FormControl>
          <div className="group relative">
            <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition group-focus-within:text-blue-400" />
            <Input
              type="password"
              placeholder="••••••••"
              {...register('password')}
              className="h-12 border-slate-600/50 bg-slate-700/40 pl-12 text-slate-100 placeholder:text-slate-500 transition focus:border-blue-500/50 focus:bg-slate-700/60 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </FormControl>
        {errors.password && (
          <FormMessage className="mt-2 text-sm text-red-400">
            {errors.password.message}
          </FormMessage>
        )}
      </FormField>

      <Button
        type="submit"
        disabled={loginMutation.isPending}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-blue-700 py-3 font-bold text-white transition-all duration-200 hover:from-blue-700 hover:to-blue-800 hover:shadow-lg hover:shadow-blue-500/50 disabled:cursor-not-allowed disabled:from-slate-600 disabled:to-slate-700 disabled:opacity-50"
        isLoading={loginMutation.isPending}
      >
        {loginMutation.isPending ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
            Signing in...
          </>
        ) : (
          <>
            Sign In
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-600/30"></div>
        </div>
        <div className="relative flex justify-center">
          <span className="bg-slate-800/60 px-3 text-sm font-medium text-slate-400">
            Or
          </span>
        </div>
      </div>

      <div className="space-y-3 text-center text-sm">
        <p className="text-slate-400">
          Don't have an account?{' '}
          <a
            href="/register"
            className="inline-flex items-center gap-1 font-bold text-blue-400 transition hover:text-blue-300"
          >
            Create one <ArrowRight className="h-3 w-3" />
          </a>
        </p>
      </div>
    </form>
  )
}
