"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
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
  Eye,
  Search,
  CheckCircle2,
  Clock,
  XCircleIcon,
  Hourglass,
  ClipboardCheck,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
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
import { ClientOrderType } from "@/types/apiTypes"
import { dateFormater, getAvatarFallback } from "@/utils/helpers"
import { OrderStatus } from "@/enums"

interface DataTableProps {
  orders: ClientOrderType[] 
  clientId: string
}

export function SingleDataTable({ orders , clientId}: DataTableProps) {

  const router = useRouter()
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState({})
  const [globalFilter, setGlobalFilter] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/20  text-[10px]"
      case "pending":
        return "text-yellow-600 bg-yellow-50 dark:text-yellow-400 dark:bg-yellow-900/20 text-[10px]"
      case "cancelled":
        return "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20 text-[10px]"
      case "awaiting":
        return "text-indigo-500 bg-indigo-50 dark:text-blue-400 dark:bg-blue-900/20 text-[10px]"
      case "accepted":
        return "text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-900/20 text-[10px] "
      default:
        return "text-gray-600 bg-gray-50 dark:text-gray-400 dark:bg-gray-900/20 text-[10px]"
    }
  }

  const exactFilter = (row: Row<ClientOrderType>, columnId: string, value: string) => {
    return row.getValue(columnId) === value
  }

  const columns: ColumnDef<ClientOrderType>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <div className="flex items-center justify-center px-2">
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all"
          />
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center justify-center px-2">
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
      size: 50,
    },
    {
      accessorKey: "orderId",
      header: "#Id",
      cell: ({ row }) => {
        const orderId = row.getValue("orderId") as string
        return <span className="font-medium">{orderId}</span>
      },
      filterFn: exactFilter,
    },
    {
      accessorKey: "Laveur",
      header: "Nom et tel du laveur",
      cell: ({ row }) => {
        const user = row.original
        return (
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              {user.washer.photoPath && (<AvatarImage src={user.washer.photoPath}/>)}
              <AvatarFallback className="text-xs font-medium">
                {getAvatarFallback(user.washer.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-medium">{user.washer.name}</span>
              <span className="text-[10px] text-muted-foreground">{user.washer.telephone}</span>
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "total",
      header: "Total",
      cell: ({ row }) => {
        const total = row.getValue("total") as string
        return <span className="font-medium">{total}</span>
      },
      filterFn: exactFilter,
    },
    {
      accessorKey: "createdAt",
      header: "Date de creation",
      cell: ({ row }) => {
        const createdAt = row.getValue("createdAt") as string
        return <span className="text-[10px]">{dateFormater(createdAt)}</span>
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as {id: OrderStatus, value: string}
        return (
          <Badge variant="secondary" className={getStatusColor(status.value)}>
            {status.id === OrderStatus.COMPLETED && (<CheckCircle2 className="size-3 text-green-900 " />)}
            {status.id === OrderStatus.PENDING && (<Clock className="size-3 text-green-900 animate-spin" />)}
            {status.id === OrderStatus.CANCELLED && (<XCircleIcon className="size-3 text-red-900" />)}
            {status.id === OrderStatus.AWAITING && (<Hourglass className="text-indigo-500 animate-spin" />)}
            {status.id === OrderStatus.ACCEPTED && (<ClipboardCheck className="text-purple-500" />)}
            {status.value}
          </Badge>
        )
      },
      filterFn: exactFilter,
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const order = row.original
        return (
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 cursor-pointer"
              onClick={() => router.push(`${clientId}/orders/${order.orderId}`)}
            >
              <Eye className="size-4" />
              <span className="sr-only">View order</span>
            </Button>
          </div>
        )
      },
    },
  ]

  const table = useReactTable({
    data: orders,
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
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 items-center space-x-2">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground " />
                    <Input
                    placeholder="Search users..."
                    value={globalFilter ?? ""}
                    onChange={(event) => setGlobalFilter(String(event.target.value))}
                    className="pl-9 placeholder:text-[12px]"
                    />
                </div>
            </div>
        </div>
        <div className="rounded-md border">
            <Table>
            <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                    return (
                        <TableHead key={header.id} className="text-[10px]">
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
                    No results.
                    </TableCell>
                </TableRow>
                )}
            </TableBody>
            </Table>
        </div>

        <div className="flex items-center justify-between space-x-2 py-4">

            <div className="flex items-center space-x-2">
            <Label htmlFor="page-size" className="text-[10px] font-medium">
                Show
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
            {table.getFilteredSelectedRowModel().rows.length} of{" "}
            {table.getFilteredRowModel().rows.length} row(s) selected.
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
                Previous
                </Button>
                <Button
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="cursor-pointer text-[10px]"
                >
                Next
                </Button>
            </div>
            </div>
        </div>
    </div>
  )
}
