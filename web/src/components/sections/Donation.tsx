import { useFrappeCreateDoc, useFrappeGetDocList } from "frappe-react-sdk"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
// import { toast } from "@/components/ui/use-toast"
import { Loader2, CheckCircle } from "lucide-react"

// Define donation schema with validation
const donationFormSchema = z.object({
  donor_name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  amount: z.number().min(1, "Amount must be at least 1"),
  currency: z.enum(["USD", "EUR", "GBP", "KES"]),
  payment_method: z.enum(["M-Pesa", "Credit Card", "PayPal", "Bank Transfer"]),
  message: z.string().optional(),
  anonymous: z.boolean().default(false),
})

type DonationFormValues = z.infer<typeof donationFormSchema>

export const Donation = () => {
  const form = useForm<DonationFormValues>({
    resolver: zodResolver(donationFormSchema),
    defaultValues: {
      currency: "USD",
      payment_method: "Credit Card",
      anonymous: false,
    },
  })

  const { createDoc, loading, isCompleted } = useFrappeCreateDoc()

  // Fetch recent donations (optional)
  const { data: recentDonations } = useFrappeGetDocList("Donation", {
    fields: ["donor_name", "amount", "currency", "creation"],
    orderBy: { field: "creation", order: "desc" },
    limit: 5,
  })

  async function onSubmit(data: DonationFormValues) {
    try {
      await createDoc("Donation", {
        ...data,
        // Add any additional fields required by your Donation doctype
        status: "Pending", // Example field
      })

      alert({
        title: "Thank you for your donation!",
        description: "Your contribution makes a difference.",
        action: <CheckCircle className="text-green-500" />,
      })
      form.reset()
    } catch (error) {
      alert({
        title: "Error",
        description: "Failed to process donation. Please try again.",
        variant: "destructive",
      })
    }
  }

  if (isCompleted) {
    return (
      <div className="text-center space-y-4 py-12">
        <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
        <h3 className="text-2xl font-bold">Donation Successful!</h3>
        <p className="text-muted-foreground">
          Thank you for your generous support.
        </p>
        <Button onClick={() => window.location.reload()}>Make Another Donation</Button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-6">Make a Donation</h2>
          
          <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="donor_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your name" {...field} />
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
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="your@email.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Amount</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="100"
                          {...field}
                          onChange={(e) => field.onChange(parseFloat(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="currency"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Currency</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select currency" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="USD">USD</SelectItem>
                          <SelectItem value="EUR">EUR</SelectItem>
                          <SelectItem value="GBP">GBP</SelectItem>
                          <SelectItem value="KES">KES</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="payment_method"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Payment Method</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select method" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="M-Pesa">M-Pesa</SelectItem>
                        <SelectItem value="Credit Card">Credit Card</SelectItem>
                        <SelectItem value="PayPal">PayPal</SelectItem>
                        <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Any special instructions..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Donate Now
              </Button>
            </form>
          </FormProvider>
        </div>

        <div className="bg-muted/50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Recent Donations</h3>
          {recentDonations?.length ? (
            <div className="space-y-4">
              {recentDonations.map((donation) => (
                <div key={donation.name} className="flex justify-between items-center p-3 bg-background rounded">
                  <div>
                    <p className="font-medium">
                      {donation.donor_name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(donation.creation).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-primary font-bold">
                    {donation.currency} {donation.amount}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No recent donations yet</p>
          )}

          <div className="mt-8">
            <h4 className="font-medium mb-2">Why Donate?</h4>
            <p className="text-muted-foreground text-sm">
              Your support helps us continue our mission. 100% of donations go directly to our programs.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Donation