"use client"

import { useState } from "react"
import {
  type ColumnDef,
  type SortingState,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { ArrowUpDown, ChevronLeft, ChevronRight, EllipsisVertical, Gift, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { Promotion, PromotionType } from "./promotion-data"

const typeLabels: Record<Exclude<PromotionType, "all">, string> = {
  reduction: "Réduction",
  fidelite: "Fidélité",
  coupon: "Coupon",
}

export function PromotionDataTable({ activeType, items }: { activeType: PromotionType; items: Promotion[] }) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState({})
  const [globalFilter, setGlobalFilter] = useState("")

  const columns: ColumnDef<Promotion>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => <Button variant="ghost" className="h-8 px-0 text-xs font-semibold hover:bg-transparent" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>Nom <ArrowUpDown className="ml-1 size-3" /></Button>,
      cell: ({ row }) => {
        const promotion = row.original
        const Icon = promotion.icon
        return (
            <div className="flex min-w-[190px] items-center gap-2">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg">
                    <Gift className="size-4" />
                </span>
                <div className="min-w-0">
                    <p className="truncate text-[10px] font-semibold text-foreground">{promotion.name}</p>
                    <p className="truncate text-[10px] text-muted-foreground">{promotion.detail}</p>
                </div>
            </div>
        )
      },
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => <Badge variant="secondary" className="text-[10px] font-medium">{typeLabels[row.original.type]}</Badge>,
    },
    {
      accessorKey: "period",
      header: "Période",
      cell: ({ row }) => <span className="text-[11px] text-muted-foreground">{row.original.period}</span>,
    },
    {
      accessorKey: "reduction",
      header: "Réduction",
      cell: ({ row }) => <span className="text-[10px] font-bold text-foreground">{row.original.reduction}</span>,
    },
    {
      accessorKey: "status",
      header: "Statut",
      cell: ({ row }) => row.original.status === "Active" ? <Badge className="border-0 bg-emerald-100 text-[10px] text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-950/50">Active</Badge> : <Badge className="border-0 bg-muted text-[10px] text-muted-foreground hover:bg-muted">Inactive</Badge>,
    },
    {
      id: "actions",
      header: "",
      cell: () => <Button variant="ghost" size="icon" className="size-7 text-muted-foreground"><EllipsisVertical className="size-4" /></Button>,
      enableSorting: false,
      enableHiding: false,
    },
  ]

  const table = useReactTable({
    data: items,
    columns,
    state: { sorting, columnVisibility, rowSelection, globalFilter },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  const title = activeType === "all" ? "Promotions récentes / spéciales" : typeLabels[activeType]

  return (
    <Card className="gap-0 overflow-hidden border-border/80 bg-card py-0 shadow-sm shadow-black/5">
        <CardHeader className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
            <div>
                <CardTitle className="text-xs text-foreground">{title}</CardTitle>
                <p className="mt-1 text-[10px] text-muted-foreground">
                    {items.length} résultat{items.length > 1 ? "s" : ""}
                </p>
            </div>
            <div className="relative w-full sm:w-56">
            <Search className="absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
            <Input
                value={globalFilter}
                onChange={(event) => setGlobalFilter(event.target.value)}
                placeholder="Rechercher..."
                className="h-8 pl-8 text-xs placeholder:text-[10px] "
            />
            </div>
        </CardHeader>

        <CardContent className="p-0">
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader className="bg-muted/40">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id} className="text-[10px]">
                                {headerGroup.headers.map((header) => (
                                    <TableHead key={header.id} >
                                    {header.isPlaceholder
                                        ? null
                                        : flexRender(
                                            header.column.columnDef.header,
                                            header.getContext()
                                        )}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id} className="text-[10px]">
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                            <TableCell
                                colSpan={columns.length}
                                className="h-24 text-center text-muted-foreground"
                            >
                                Aucune promotion trouvée.
                            </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3">
                <div className="flex items-center gap-2">
                    <span className="text-[10px] text-muted-foreground">Afficher</span>
                    <Select
                        value={`${table.getState().pagination.pageSize}`}
                        onValueChange={(value) => table.setPageSize(Number(value))}
                    >
                    <SelectTrigger className="h-8 w-16 text-[10px]">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {[5, 10, 20].map((size) => (
                        <SelectItem key={size} value={`${size}`} className="text-xs">
                            {size}
                        </SelectItem>
                        ))}
                    </SelectContent>
                    </Select>
                    <span className="hidden text-[10px] text-muted-foreground sm:inline">
                        sur cette page
                    </span>
                </div>

                <span className="hidden text-[10px] text-muted-foreground md:inline">
                    {table.getSelectedRowModel().rows.length} sélectionnée
                    {table.getSelectedRowModel().rows.length > 1 ? "s" : ""}
                </span>

                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-medium text-foreground">
                        Page {table.getState().pagination.pageIndex + 1} /{" "}
                        {Math.max(table.getPageCount(), 1)}
                    </span>
                    <Button
                        variant="outline"
                        size="icon"
                        className="size-8"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                    <ChevronLeft className="size-3.5" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="size-8"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                    <ChevronRight className="size-3.5" />
                    </Button>
                </div>
            </div>
        </CardContent>
    </Card>
  )
}