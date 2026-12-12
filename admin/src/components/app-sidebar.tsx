"use client"

import * as React from "react"
import {
  LayoutPanelLeft,
  LayoutDashboard,
  Mail,
  CheckSquare,
  MessageCircle,
  Calendar,
  Shield,
  AlertTriangle,
  Settings,
  HelpCircle,
  CreditCard,
  LayoutTemplate,
  Users,
  Package,
  Sparkles,
  Wallet,
  BadgePercent,
  Megaphone,
  Tag,
  BadgeDollarSign,
  SettingsIcon,
  Receipt,
  Banknote,
  ShieldCheck,
} from "lucide-react"
import Link from "next/link"
import { Logo } from "@/components/logo"
import { SidebarNotification } from "@/components/sidebar-notification"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "ShadcnStore",
    email: "store@example.com",
    avatar: "",
  },
  navGroups: [
    {
      label: "Home",
      items: [
        {
          title: "Tableau de bord",
          url: "/dashboard",
          icon: LayoutPanelLeft,
          color: 'text-purple-900'
        },
      ],
    },
    {
      label: "Menu",
      items: [
        {
          title: "Commandes",
          url: "/orders",
          icon: Package,
          color: 'text-amber-500'
        },
        {
          title: "Laveurs",
          url: "/washers",
          icon: Sparkles,
          color: 'text-amber-900'
        },
        {
          title: "Clients",
          url: "/clients",
          icon: Users,
          color: 'text-cyan-500'
        },
        // {
        //   title: "Paiements",
        //   url: "/admin/paiements",
        //   icon: Wallet,
        //   color: 'text-pink-900'
        // },
        {
          title: "Tarifs",
          url: "/tarifs",
          icon: BadgeDollarSign,
          color: 'text-teal-900'
        },
        // {
        //   title: "Promotion",
        //   url: "/admin/promotion",
        //   icon: Tag,
        //   color: 'text-pink-700'
        // },
        {
          title: "Paiements",
          url: "/paiements",
          icon: Banknote,
          color: 'text-emerald-500'
        },
      ],
    },
    {
      label: "Settings",
      items: [
        {
          title: "Paramètres",
          url: "/settings",
          icon: SettingsIcon,
          color: 'text-purple-500'
        },
        {
          title: "Politique de confidentialité",
          url: "/privacy",
          icon: ShieldCheck,
          color: 'text-purple-500'
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <div className="flex border  items-center justify-center rounded-lg">
                  <Logo  className="text-current" />
                </div>
                <div className="grid flex-1 text-left text-xs leading-tight">
                  <span className="truncate font-bold tex-xs">Mobile Car Wash</span>
                  <span className="truncate font-extrasmall text-[10px]">Tableau de Bord</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {data.navGroups.map((group) => (
          <NavMain key={group.label} label={group.label} items={group.items} />
        ))}
      </SidebarContent>
      <SidebarFooter>
        <SidebarNotification />
      </SidebarFooter>
    </Sidebar>
  )
}
