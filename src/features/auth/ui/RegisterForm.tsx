import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { ArrowRight, Lock, Mail, User } from 'lucide-react'
import { useForm } from 'react-hook-form'

import { useRegister } from '@/entities/auth/api/hooks'
import { RegisterInput, RegisterSchema } from '@/entities/auth/types'
import { Button } from '@/shared/ui/button/Button'
import {
  FormControl,
  FormField,
  FormLabel,
  FormMessage,
} from '@/shared/ui/form/Form'
import { Input } from '@/shared/ui/input/Input'

export const RegisterForm = () => {
  const navigate = useNavigate()
  const registerMutation = useRegister()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(RegisterSchema),
  })

  const onSubmit = async (data: RegisterInput) => {
    registerMutation.mutate(data, {
      onSuccess: () => {
        navigate({ to: '/employees' })
      },
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <FormField>
        <FormLabel className="mb-3 block text-sm font-semibold text-slate-200">
          Full Name
        </FormLabel>
        <FormControl>
          <div className="group relative">
            <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition group-focus-within:text-emerald-400" />
            <Input
              type="text"
              placeholder="John Doe"
              {...register('fullName')}
              className="h-12 border-slate-600/50 bg-slate-700/40 pl-12 text-slate-100 placeholder:text-slate-500 transition focus:border-emerald-500/50 focus:bg-slate-700/60 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </FormControl>
        {errors.fullName && (
          <FormMessage className="mt-2 text-sm text-red-400">
            {errors.fullName.message}
          </FormMessage>
        )}
      </FormField>

      <FormField>
        <FormLabel className="mb-3 block text-sm font-semibold text-slate-200">Email Address</FormLabel>
        <FormControl>
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-400 transition" />
            <Input
              type="email"
              placeholder="you@example.com"
              {...register('email')}
              className="pl-12 h-12 bg-slate-700/40 border-slate-600/50 text-slate-100 placeholder:text-slate-500 focus:bg-slate-700/60 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition"
            />
          </div>
        </FormControl>
        {errors.email && (
          <FormMessage className="text-red-400 text-sm mt-2">
            {errors.email.message}
          </FormMessage>
        )}
      </FormField>

      {/* Password Field */}
      <FormField>
        <FormLabel className="block text-sm font-semibold text-slate-200 mb-3">Password</FormLabel>
        <FormControl>
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-400 transition" />
            <Input
              type="password"
              placeholder="••••••••"
              {...register('password')}
              className="pl-12 h-12 bg-slate-700/40 border-slate-600/50 text-slate-100 placeholder:text-slate-500 focus:bg-slate-700/60 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition"
            />
          </div>
        </FormControl>
        {errors.password && (
          <FormMessage className="text-red-400 text-sm mt-2">
            {errors.password.message}
          </FormMessage>
        )}
      </FormField>

      {/* Info Box */}
      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4 flex gap-3">
        <div className="text-emerald-400 text-lg shrink-0">✓</div>
        <div className="text-sm">
          <p className="text-emerald-300 font-semibold">Demo Mode Active</p>
          <p className="text-emerald-200/70">Create any account to get started</p>
        </div>
      </div>

      {/* Create Account Button */}
      <Button
        type="submit"
        disabled={registerMutation.isPending}
        className="w-full h-12 bg-linear-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:from-slate-600 disabled:to-slate-700 text-white font-bold py-3 rounded-xl transition-all duration-200 transform hover:shadow-lg hover:shadow-emerald-500/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        isLoading={registerMutation.isPending}
      >
        {registerMutation.isPending ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            Creating account...
          </>
        ) : (
          <>
            Create Account
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </Button>

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-600/30"></div>
        </div>
        <div className="relative flex justify-center">
          <span className="px-3 bg-slate-800/60 text-slate-400 text-sm font-medium">Or</span>
        </div>
      </div>

      {/* Links Section */}
      <div className="space-y-3 text-center text-sm">
        <p className="text-slate-400">
          Already have an account?{' '}
          <a 
            href="/login" 
            className="text-emerald-400 hover:text-emerald-300 font-bold transition inline-flex items-center gap-1"
          >
            Sign in <ArrowRight className="w-3 h-3" />
          </a>
        </p>
      </div>
    </form>
  );
};
