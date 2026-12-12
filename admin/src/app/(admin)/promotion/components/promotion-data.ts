import type { LucideIcon } from "lucide-react"
import { Gift, Percent, Ticket, Users } from "lucide-react"

export type PromotionType = "all" | "reduction" | "fidelite" | "coupon"
export type Promotion = { name: string; detail: string; type: Exclude<PromotionType, "all">; period: string; reduction: string; status: "Active" | "Inactive"; icon: LucideIcon; tone: string }

export const promotionTabs: Array<{ value: PromotionType; label: string; icon: LucideIcon }> = [
  { value: "all", label: "Toutes les promotions", icon: Ticket },
  { value: "reduction", label: "Réductions", icon: Percent },
  { value: "fidelite", label: "Fidélité", icon: Users },
]

export const promotions: Promotion[] = [
  { name: "Weekend Special", detail: "Tous les week-ends", type: "reduction", period: "Sam. - Dim.", reduction: "15%", status: "Active", icon: Gift, tone: "bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300" },
  { name: "Mobile Money", detail: "Paiement par Mobile Money", type: "reduction", period: "Toujours", reduction: "10%", status: "Active", icon: Percent, tone: "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300" },
  { name: "Fidélité mensuelle", detail: "Après 5 lavages dans le mois", type: "fidelite", period: "Mensuelle", reduction: "15%", status: "Active", icon: Users, tone: "bg-violet-100 text-violet-600 dark:bg-violet-950/50 dark:text-violet-300" },
  { name: "VIP Client", detail: "Pour nos clients les plus fidèles", type: "fidelite", period: "10 lavages", reduction: "20%", status: "Active", icon: Gift, tone: "bg-amber-100 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300" },
  { name: "Nouveau client", detail: "Premier lavage", type: "fidelite", period: "1er lavage", reduction: "10%", status: "Active", icon: Gift, tone: "bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-950/50 dark:text-fuchsia-300" },
  { name: "Code promo : GOMA2025", detail: "Pour tous les clients", type: "coupon", period: "Jusqu'au 31 déc. 2025", reduction: "15%", status: "Inactive", icon: Ticket, tone: "bg-orange-100 text-orange-600 dark:bg-orange-950/50 dark:text-orange-300" },
]