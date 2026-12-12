"use client"

import { useState } from "react"
import {
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
  type Row,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import {
  ChevronDown,
  EllipsisVertical,
  Trash2,
  Search,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Payment } from "../page"
import { getAvatarFallback } from "@/utils/helpers"
import { PayementsType } from "@/types/apiTypes"
import { NetworkEnum, PaymentStatus } from "@/enums"

interface DataTableProps {
  payments: PayementsType[]
}

export function DataTable({ payments}: DataTableProps) {
  console.log(payments)
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState({})
  const [globalFilter, setGlobalFilter] = useState("")

  const filters = [
    [
      'statusId', 
      'Statut : Tous',
      [
        {
          name: "Reussie",
          value: PaymentStatus.SUCCESS
        },
        {
          name: "Echouée",
          value: PaymentStatus.FAIL
        },
        {
          name: "En attente",
          value: PaymentStatus.PENDING
        }
      ]
    ],
    [
      'paymentMethod', 
      'Mode : Tous', 
      [
        {
          name: "CASH",
          value: NetworkEnum.CASH
        },
        {
          name: "AIRTEL",
          value: NetworkEnum.AIRTEL
        },
        {
          name: "ORANGE",
          value: NetworkEnum.ORANGE
        },
        {
          name: "M-PESA",
          value: NetworkEnum.MPESA
        }
      ]
    ],
  ]

  const getStatusColor = (status: PaymentStatus) => {
    switch (status) {
      case PaymentStatus.SUCCESS:
        return "text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/20  text-[10px]"
      case PaymentStatus.PENDING:
        return "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20 text-[10px]"
      case PaymentStatus.FAIL:
        return "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20 text-[10px]"
      default:
        return "text-gray-600 bg-gray-50 dark:text-gray-400 dark:bg-gray-900/20 text-[10px]"
    }
  }

  const exactFilter = (row: Row<PayementsType>, columnId: string, value: string) => {
    return row.getValue(columnId) === value
  }

  const columns: ColumnDef<PayementsType>[] = [
    {
      accessorKey: "transactionId",
      header: "ID de la transaction",
    },
    {
      accessorKey: "customer",
      header: "Client",
      cell: ({ row }) => {
        const payment = row.original
        return (
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              {payment.client.photoPath && (
                <AvatarImage 
                  src={payment.client.photoPath}/>
              )}
              <AvatarFallback className="text-xs font-medium">
                {getAvatarFallback(payment.client.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-medium">{payment.client.name}</span>
              <span className="text-[8px] text-muted-foreground">{payment.client.telephone}</span>
            </div>
          </div>
        )
      },
    },
    { accessorKey: "amount", header: "Montant"},
    { accessorKey: "paymentMethod", header: "Mode de paiement", cell: ({row}) => <span>
      {row.getValue("paymentMethod") ===NetworkEnum.CASH && "CASH"}
      {row.getValue("paymentMethod") ===NetworkEnum.AIRTEL && "AIRTEL MONEY"}
      {row.getValue("paymentMethod") ===NetworkEnum.ORANGE && "ORANGE MONEY"}
      {row.getValue("paymentMethod") ===NetworkEnum.MPESA && "M-PESA"}
    </span>},
    { accessorKey: "date", header: "Date" },
    { accessorKey: "statusId", header: "Statut de la transaction", cell: ({ row }) => <Badge variant="secondary" className={getStatusColor(row.getValue("statusId"))}>
      {row.getValue("statusId") ===PaymentStatus.SUCCESS && "Reussie"}
      {row.getValue("statusId") ===PaymentStatus.FAIL && "Echoué"}
      {row.getValue("statusId") ===PaymentStatus.PENDING && "En attente"}
    </Badge>, filterFn: exactFilter },
  ]

  const table = useReactTable({
    data: payments,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter,
    },
  })

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground " />
            <Input
              placeholder="Rechercher par ID ou client..."
              value={globalFilter ?? ""}
              onChange={(event) => setGlobalFilter(String(event.target.value))}
              className="pl-9 placeholder:text-[12px]"
            />
        </div>
        {filters.map(([column, label, options]) => (
          <Select 
            key={column as string} 
            value={
              (table.getColumn(column as string)?.getFilterValue() as string) ?? "all"
            }
            onValueChange={(value) => {
              table.getColumn(column as string)?.setFilterValue(
                value === "all" ? undefined : value
              )
              table.setPageIndex(0)
            }}
            >
            <SelectTrigger className="w-full text-[10px] lg:w-36">
              <SelectValue placeholder={label as string} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="text-[10px]">{label as string}</SelectItem>
              {(options as {name: string, value: string}[]).map((option) => <SelectItem key={option.value} value={option.value} className="text-[10px]">{option.name}</SelectItem>)}
            </SelectContent>
          </Select>
        ))}
        <Button variant="ghost" className="text-[10px]" onClick={() => { setGlobalFilter(''); table.resetColumnFilters() }}>Réinitialiser</Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} className="text-xs">
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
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
                  className="h-24 text-center"
                >
                  Aucun résultat.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between space-x-2 py-4">

        <div className="flex items-center space-x-2">
          <Label htmlFor="page-size" className="text-[10px] font-medium">
            Afficher
          </Label>
          <Select
            value={`${table.getState().pagination.pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(Number(value))
            }}
          >
            <SelectTrigger className="w-20 text-[10px] cursor-pointer" id="page-size">
              <SelectValue placeholder={table.getState().pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side="top" >
              {[10, 20, 30, 40, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`} className="text-[10px]">
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1 text-[10px] text-muted-foreground hidden sm:block">
          Affichage de {table.getRowModel().rows.length} sur {table.getFilteredRowModel().rows.length} entrée(s)
        </div>
        <div className="flex items-center space-x-6 lg:space-x-8">
          <div className="flex items-center space-x-2 hidden sm:block">
            <p className="text-[10px] font-medium">Page</p>
            <strong className="text-[10px]">
              {table.getState().pagination.pageIndex + 1} of{" "}
              {table.getPageCount()}
            </strong>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="cursor-pointer text-[10px]"
            >
              Précédente
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="cursor-pointer text-[10px]"
            >
              Suivante
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
