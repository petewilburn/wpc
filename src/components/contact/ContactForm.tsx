"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  company: z.string().optional(),
  phone: z.string().optional(),
  serviceInterest: z.enum([
    "Software Systems",
    "Industrial Automation",
    "Mechanical Engineering",
    "Forensic Engineering",
    "General Inquiry"
  ]),
  message: z.string().min(20, { message: "Message must be at least 20 characters." }),
  website: z.string().max(0, { message: "Invalid submission." }),
  _rendered: z.number()
})

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitStatus, setSubmitStatus] = React.useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = React.useState('')

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      serviceInterest: "General Inquiry",
      message: "",
      website: "",
      _rendered: 0
    },
  })

  React.useEffect(() => {
    form.setValue("_rendered", Date.now())
  }, [form])

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    setSubmitStatus('idle')
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.')
      }

      setSubmitStatus('success')
      form.reset()
    } catch (error: unknown) {
      console.error('Submission error:', error)
      setSubmitStatus('error')
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Failed to send message. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitStatus === 'success') {
    return (
      <div className="bg-card border border-border rounded-lg p-8 text-center space-y-4">
        <div className="mx-auto w-12 h-12 bg-primary/15 rounded-full flex items-center justify-center mb-4">
          <CheckCircle2 className="w-6 h-6 text-primary" />
        </div>
        <h3 className="font-mono text-xl tracking-[0.14em] uppercase text-foreground">
          Message Sent
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
          Your correspondence has been received by Wilburn Pacific Company.
        </p>
        <Button
          variant="outline"
          onClick={() => setSubmitStatus('idle')}
          className="mt-6 font-mono text-xs tracking-[0.18em] uppercase border-border text-foreground hover:bg-dark-hover-bg hover:text-primary"
        >
          Send Another Message
        </Button>
      </div>
    )
  }

  return (
    <div className="bg-card text-card-foreground rounded-lg border border-border p-6 md:p-8">
      {submitStatus === 'error' && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-md flex gap-3 text-destructive">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-sm font-medium">{errorMessage}</p>
        </div>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="hidden" aria-hidden="true">
            <FormField
              control={form.control}
              name="website"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Website</FormLabel>
                  <FormControl>
                    <Input placeholder="Leave this empty" {...field} tabIndex={-1} />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs tracking-[0.16em] uppercase text-muted-foreground">
                    Full Name <span className="text-primary">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs tracking-[0.16em] uppercase text-muted-foreground">
                    Email Address <span className="text-primary">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="name@domain.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs tracking-[0.16em] uppercase text-muted-foreground">
                    Organization
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Optional" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs tracking-[0.16em] uppercase text-muted-foreground">
                    Telephone
                  </FormLabel>
                  <FormControl>
                    <Input type="tel" placeholder="Optional" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-mono text-xs tracking-[0.16em] uppercase text-muted-foreground">
                  Message <span className="text-primary">*</span>
                </FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="State the nature of your inquiry..."
                    className="min-h-[150px] resize-y"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full h-12 font-mono text-xs tracking-[0.22em] uppercase bg-primary text-primary-foreground hover:bg-primary-hover-bg hover:text-primary-foreground"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Transmitting...
              </>
            ) : (
              "Submit Inquiry"
            )}
          </Button>
        </form>
      </Form>
    </div>
  )
}
