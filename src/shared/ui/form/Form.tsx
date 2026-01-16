import React from 'react';
import { useForm, FormProvider as RHFProvider, FieldValues, UseFormProps } from 'react-hook-form';
import { cn } from '@/shared/lib/utils';

const FormProvider = RHFProvider;

interface FormProps<T extends FieldValues> extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  onSubmit: (data: T) => void | Promise<void>;
  children: React.ReactNode;
  formProps?: UseFormProps<T>;
}

const Form = React.forwardRef<HTMLFormElement, FormProps<any>>(
  ({ onSubmit, children, formProps, className, ...props }, ref) => {
    const methods = useForm(formProps);

    return (
      <FormProvider {...methods}>
        <form
          ref={ref}
          onSubmit={methods.handleSubmit(onSubmit)}
          className={className}
          {...props}
        >
          {children}
        </form>
      </FormProvider>
    );
  }
);
Form.displayName = 'Form';

const FormField = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('space-y-2', className)} {...props} />
);
FormField.displayName = 'FormField';

const FormLabel = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label ref={ref} className={cn('text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70', className)} {...props} />
  )
);
FormLabel.displayName = 'FormLabel';

const FormControl = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={className} {...props} />
);
FormControl.displayName = 'FormControl';

const FormDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('text-sm text-muted-foreground', className)} {...props} />
  )
);
FormDescription.displayName = 'FormDescription';

const FormMessage = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('text-sm font-medium text-destructive', className)} {...props} />
  )
);
FormMessage.displayName = 'FormMessage';

export { Form, FormField, FormLabel, FormControl, FormDescription, FormMessage, FormProvider };
