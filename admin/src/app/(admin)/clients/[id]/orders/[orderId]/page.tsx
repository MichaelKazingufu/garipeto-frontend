"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { OrderStatus } from "@/enums"
import { getSingleClient } from "@/lib/features/clients/clientsReducer"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import type { ClientOrderType } from "@/types/apiTypes"
import { dateFormater, getAvatarFallback } from "@/utils/helpers"
import {
    ArrowLeft,
    CalendarDays,
    CheckCircle2,
    Circle,
    CreditCard,
    Droplets,
    Hourglass,
    LoaderCircle,
    PackageCheck,
    TriangleDashedIcon,
    UserRound,
    XCircle
} from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { useEffect } from "react"

const statusLabels: Record<string, string> = {
  [OrderStatus.AWAITING]: "En attente",
  [OrderStatus.ACCEPTED]: "Acceptée",
  [OrderStatus.ARRIVED]: "Laveur arrivé",
  [OrderStatus.PENDING]: "En cours",
  [OrderStatus.AWAITING_CUSTOMER_CONFIRMATION]: "Confirmation du client",
  [OrderStatus.AWAITING_PAYMENT]: "Paiement en attente",
  [OrderStatus.PAID]: "Payée",
  [OrderStatus.COMPLETED]: "Terminée",
  [OrderStatus.DISPUTED]: "Litige",
  [OrderStatus.CANCELLED]: "Annulée",
}

function getStatusLabel(order: ClientOrderType) {
  return statusLabels[order.status.id] ?? order.status.id
}

function getStatusId(order: ClientOrderType) {
  return Number(order.status.value)
}

function OrderHistory({ order }: { order: ClientOrderType }) {
    const currentStatus = getStatusId(order)
    const steps = 
        [
            { 
                label: "Commande créée", 
                icon: <PackageCheck className="text-green-500" size={16}/>, 
                status: OrderStatus.AWAITING, 
                date: order.createdAt 
            },
            { 
                label: "Commande acceptée", 
                icon: <UserRound className="text-green-500" size={16}/>, 
                status: OrderStatus.ACCEPTED, 
                date: order.acceptedAt },
            { 
                label: "Laveur arrivé", 
                icon: <Droplets className="text-green-500" size={16}/>, 
                status: OrderStatus.ARRIVED, 
                date: order.arrivedAt },
            { 
                label: "Lavage en cours", 
                icon: <LoaderCircle className="text-green-500" size={16}/>, 
                status: OrderStatus.PENDING, 
                date: order.startedAt },
            { 
                label: "En attente de confirmation du client", 
                icon: <Hourglass className="text-green-500" size={16}/>, 
                status: OrderStatus.AWAITING_CUSTOMER_CONFIRMATION, 
                date: order.finishedAt },
            { 
                label: "En attente du paiement", 
                icon: <TriangleDashedIcon className="text-green-500" size={16}/>, 
                status: OrderStatus.AWAITING_PAYMENT, 
                date: order.clientConfirmAt },
            { 
                label: "Paiement confirmé", 
                icon: <CreditCard className="text-green-500" size={16}/>, 
                status: OrderStatus.PAID, 
                date: order.paidAt },
            { 
                label: "Commande terminée", 
                icon: <CheckCircle2 className="text-green-500" size={16}/>, 
                status: OrderStatus.COMPLETED, 
                date: order.completedAt },
            { 
                label: "Commande annullée", 
                icon: <XCircle className="text-red-500" size={16}/>, 
                status: OrderStatus.CANCELLED, 
                date: order.cancelledAt },
        ]
  const isCancelled = currentStatus === OrderStatus.CANCELLED

    return (
        <Card className="h-fit">
            <CardHeader className="border-b pb-4">
                <CardTitle className="text-xs">Historique de la commande</CardTitle>
            </CardHeader>
            <CardContent className="pt-5">
                <div className="relative space-y-6 before:absolute before:bottom-5 before:left-[15px] before:top-5 before:w-px before:bg-border">
                {steps.map((step, index) => {
                    const complete = !isCancelled && currentStatus >= step.status
                    const Icon = complete ? step.icon : Circle
                    return (
                        <div key={step.label}>
                            {step.date && (
                                <div  className="relative flex gap-3">
                                    <div className={`z-10 flex size-8 shrink-0 items-center justify-center rounded-full border ${complete ? "border-primary bg-primary/10 text-primary" : "border-muted-foreground/30 bg-background text-muted-foreground/50"}`}>
                                        {step.icon}
                                    </div>
                                    <div className="min-w-0 pt-0.5">
                                    <p className={`text-[10px] font-medium `}>{step.label}</p>
                                    <p className="mt-1 text-[10px] etxt text-muted-foreground">{dateFormater(step.date)}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )
                })}
                {isCancelled && <div className="relative flex gap-3"><div className="z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600"><Circle className="size-4 fill-current" /></div><div className="pt-0.5"><p className="text-sm font-medium text-red-600">Commande annulée</p><p className="mt-1 text-xs text-muted-foreground">{dateFormater(order.updatedAt)}</p></div></div>}
                </div>
            </CardContent>
        </Card>
    )
}

function OrderSummary({ order }: { order: ClientOrderType }) {
    const currentStatus = getStatusId(order)
    const paid = [
        OrderStatus.PAID,
        OrderStatus.COMPLETED,
    ]
  return (
    <Card>
        <CardHeader className="border-b pb-4">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <CardTitle className="text-xs">Résumé de la commande</CardTitle>
                    <p className="mt-1 text-[10px] text-muted-foreground">{order.orderId}</p>
                </div>
                <Badge>{order.status.value}</Badge>
            </div>
        </CardHeader>
      <CardContent className="space-y-4 pt-5">
        <div className="grid gap-4 sm:grid-cols-3">
            {order.items.map(item =>(
                <div key={item.id}>
                    <div>
                        <p className="text-[10px] text-muted-foreground">Véhicule</p>
                        <p className="mt-1 text-xs font-medium">{item.vehiculeId || "Non renseigné"}</p>
                    </div>
                    <div>
                        <p className="text-[10px] text-muted-foreground">Service</p>
                        <p className="mt-1 text-xs font-medium">{order.reason || "Lavage automobile"}</p>
                    </div>
                    <div>
                        <p className="text-[10px] text-muted-foreground">Prix</p>
                        <p className="mt-1 text-xs font-medium">{order.total}$</p>
                    </div>
                </div>
            ))}
        </div>
        <div className="flex items-center justify-between border-t pt-4">
            <span className="text-xs font-semibold">Total</span>
            <span className="text-xs font-bold">{order.total}$</span>
        </div>
        <div className="flex items-center justify-between rounded-md bg-muted/40 px-3 py-2">
            <span className="flex items-center gap-2 text-[10px] text-muted-foreground">
                <CreditCard className="size-4" />Paiement
            </span>
            <span className="text-[10px] font-medium">
                {paid.includes(currentStatus)? "Payé" : "Non payé"}
            </span>
        </div>
      </CardContent>
    </Card>
  )
}

function WasherDetails({ order }: { order: ClientOrderType }) {
  const washer = order.washer
  return (
    <Card>
        <CardHeader className="border-b pb-4">
            <CardTitle className="text-xs">Informations du laveur</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-5 pt-5 sm:grid-cols-[auto_1fr] sm:items-center">
            <Avatar className="size-16">
                <AvatarImage src={washer.photoPath ?? undefined} />
                <AvatarFallback>
                    {getAvatarFallback(washer.name)}
                </AvatarFallback>
            </Avatar>
            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <p className="text-[10px] mb-1 text-muted-foreground">Nom</p>
                    <p className="text-[10px] font-medium">{washer.name}</p>
                </div>
                <div>
                    <p className="text-[10px] mb-1 text-muted-foreground">Téléphone</p>
                    <p className="text-[10px] font-medium">{washer.telephone}</p>
                </div>
                <div>
                    <p className="text-[10px] mb-1 text-muted-foreground">Commande créée</p>
                    <p className="flex items-center gap-1 text-[10px]">
                        <CalendarDays className="size-3.5 text-muted-foreground" />{dateFormater(order.createdAt)}
                    </p>
                </div>
                <div>
                    <p className="text-[10px] mb-1 text-muted-foreground">Dernière mise à jour</p>
                    <p className="flex items-center gap-1 text-[10px]">
                        <CalendarDays className="size-3.5 text-muted-foreground" />{dateFormater(order.updatedAt)}
                    </p>
                </div>
            </div>
        </CardContent>
    </Card>
  )
}

export default function OrderDetailPage() {
  const params = useParams<{ id: string; orderId: string }>()
  const dispatch = useAppDispatch()
  const { client, loading } = useAppSelector((state) => state.clients)
  const router = useRouter()

  useEffect(() => {
    if (params.id) dispatch(getSingleClient(params.id))
  }, [dispatch, params.id])

  const order = client?.clientOrders.find((item) => item.orderId === params.orderId)

  if (loading || !client) return <div className="p-6 text-sm text-muted-foreground">Chargement de la commande...</div>
  if (!order) return <div className="p-6 text-sm text-muted-foreground">Commande introuvable.</div>

  return (
    <div className="space-y-6 px-4 md:px-6">
        <div className="flex">
            <Button variant="outline" onClick={()=> router.back()}>
                <ArrowLeft/>
            </Button>
            <div className="ml-4">
                <h1 className="text-lg font-bold tracking-tight">Détails de la commande</h1>
                <p className="text-xs text-muted-foreground">Commande {order.orderId} pour {client.name}</p>
            </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-[7fr_3fr] lg:items-start">
            <div className="space-y-6">
                <OrderSummary order={order} />
                <WasherDetails order={order} />
            </div>
            <OrderHistory order={order} />
        </div>
    </div>
  )
}
