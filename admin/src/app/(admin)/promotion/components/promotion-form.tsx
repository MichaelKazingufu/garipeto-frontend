import { CalendarDays, Check, Plus, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function PromotionForm() {
  return (
    <Card className="gap-0 border-border/80 bg-card py-0 shadow-sm shadow-black/5">
      <CardHeader className="border-b border-border px-4 py-3">
        <CardTitle className="text-xs text-foreground">
          Créer une promotion
        </CardTitle>
        <p className="text-[10px] text-muted-foreground">
          Configurez une nouvelle offre ou un programme de fidélité.
        </p>
      </CardHeader>

      <CardContent className="space-y-4 p-4">
        {/* <div className="grid grid-cols-3 rounded-lg border border-border bg-muted/40 p-1">
          <Button
            variant="ghost"
            className="h-8 bg-background text-[10px] text-blue-600 shadow-sm dark:text-blue-300"
          >
            <span className="font-bold">%</span>
            Réduction
          </Button>
          <Button
            variant="ghost"
            className="h-8 gap-1 text-[10px] text-muted-foreground"
          >
            <Users className="size-3" />
            Fidélité
          </Button>
          <Button
            variant="ghost"
            className="h-8 gap-1 text-[10px] text-muted-foreground"
          >
            <span>▣</span>
            Coupon
          </Button>
        </div> */}

        <Field label="Nom de la promotion *">
          <Input placeholder="Ex: Weekend Special" className="h-9 text-xs placeholder:text-[10px]" />
        </Field>

        <Field label="Description">
          <Textarea
            placeholder="Décrivez brièvement la promotion..."
            className="min-h-16 resize-none text-[10px] placeholder:text-[10px]"
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Type de réduction *">
            <select className="border-input h-9 w-full rounded-md border bg-background px-3 text-[10px]">
              <option>Pourcentage</option>
              <option>Montant fixe</option>
            </select>
          </Field>

          <Field label="Valeur *">
            <div className="relative">
              <Input defaultValue="15" className="h-9 pr-7 text-[10px]" />
              <span className="absolute right-3 top-2 text-[10px] text-muted-foreground">
                %
              </span>
            </div>
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <DateField label="Date de début" value="13/09/2025" />
          <DateField
            label="Date de fin (optionnel)"
            value="31/12/2025"
          />
        </div>

        <Field label="Conditions">
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-md border border-dashed border-blue-200 p-3 text-left hover:bg-blue-50/40 dark:border-blue-800 dark:hover:bg-blue-950/30"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300">
              <Plus className="size-4" />
            </span>
            <span>
              <span className="block text-[11px] font-medium text-blue-600 dark:text-blue-300">
                Ajouter une condition
              </span>
              <span className="block text-[9px] text-muted-foreground">
                Ex. Jour de la semaine, méthode de paiement, nombre de lavages...
              </span>
            </span>
          </button>
        </Field>

        <Field label="Priorité">
          <Input defaultValue="1" className="h-9 text-[10px] placeholder:text-[10px]" />
          <p className="text-[9px] text-muted-foreground">
            Plus le nombre est élevé, plus la promotion est prioritaire.
          </p>
        </Field>

        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-full bg-blue-600 text-white">
            <Check className="size-3" />
          </span>
          <div>
            <p className="text-[11px] font-medium text-foreground">Active</p>
            <p className="text-[9px] text-muted-foreground">
              La promotion sera visible et applicable.
            </p>
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          <Button variant="outline" className="h-9 flex-1 text-xs">
            Annuler
          </Button>
          <Button className="h-9 flex-1 bg-blue-600 text-xs hover:bg-blue-700">
            Créer la promotion
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-[11px] text-muted-foreground">{label}</Label>
      {children}
    </div>
  )
}

function DateField({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <Field label={label}>
      <div className="relative">
        <Input defaultValue={value} className="h-9 pl-8 text-xs" />
        <CalendarDays className="absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
      </div>
    </Field>
  )
}
