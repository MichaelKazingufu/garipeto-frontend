
"use client";

import { useState } from "react";

import {
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
  type Row,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Eye,
  Pencil,
  CheckCircle2,
  Clock,
  XCircleIcon,
  Hourglass,
  ClipboardCheck,
  X,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { ExportPayloadType, OrderType } from "@/types/apiTypes";
import { DashboardPeriodEnum, OrderStatus } from "@/enums";

import { getAvatarFallback } from "@/utils/helpers";
import CancelDialog from "./cancell-dialog";

import { useAppDispatch } from "@/lib/hooks";

import {
  cancelOrder,
  generateCsv,
  generatePdf,
} from "@/lib/features/orders/ordersReducer";

import { ExportCsvButton } from "./export-csv-button";
import { ExportPdfButton } from "./export-pdf-button";

// --------------------------------------------------
// PROPS
// --------------------------------------------------

interface DataTableProps {
  orders: OrderType[];

  load: () => Promise<unknown>;
  loadMore: (
    cursor: number | null
  ) => Promise<unknown>;

  nextCursor: number | null;
  hasMore: boolean;
  loading: boolean;
}

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export function DataTable({
  orders,
  load,
  loadMore,
  nextCursor,
  hasMore,
  loading,
}: DataTableProps) {
  const dispatch = useAppDispatch();

  // -----------------------------------------------
  // TABLE STATES
  // -----------------------------------------------

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] =
    useState<ColumnFiltersState>([]);

  const [columnVisibility, setColumnVisibility] =
    useState<VisibilityState>({});

  const [rowSelection, setRowSelection] = useState({});
  const [globalFilter, setGlobalFilter] = useState("");

  // -----------------------------------------------
  // CURSOR PAGINATION STATES
  // -----------------------------------------------

  const [pageIndex, setPageIndex] = useState(0);

  const [pageSize, setPageSize] = useState(10);

  // Cursor used to retrieve each page.
  // Page 1 always starts with null.
  const [cursorHistory, setCursorHistory] =
    useState<(number | null)[]>([null]);

  // Prevent multiple requests from pagination clicks.
  const [isNavigating, setIsNavigating] = useState(false);

  const isBusy = loading || isNavigating;

  // -----------------------------------------------
  // EXPORT FUNCTIONS
  // -----------------------------------------------

  const exportCsv = async (filter: DashboardPeriodEnum) => {
    try {
      const arg: {
        period: DashboardPeriodEnum;
        payload: ExportPayloadType;
      } = {
        period: filter,
        payload: "orders",
      };

      await dispatch(generateCsv(arg));
    } catch (error) {
      console.error("CSV export failed:", error);
    }
  };

  const exportPdf = async (filter: DashboardPeriodEnum) => {
    try {
      const arg: {
        period: DashboardPeriodEnum;
        payload: ExportPayloadType;
      } = {
        period: filter,
        payload: "orders",
      };

      await dispatch(generatePdf(arg));
    } catch (error) {
      console.error("PDF export failed:", error);
    }
  };

  // -----------------------------------------------
  // ORDER ACTIONS
  // -----------------------------------------------

  const hideCancelBtn = [
    OrderStatus.AWAITING,
    OrderStatus.ACCEPTED,
    OrderStatus.ARRIVED,
  ];

  const handleCancelOrder = async (id: string) => {
    await dispatch(cancelOrder(id));

    // Reload the current page after cancellation.
    const currentCursor = cursorHistory[pageIndex] ?? null;

    await load();
  };

  // -----------------------------------------------
  // NEXT PAGE
  // -----------------------------------------------

  const handleNextPage = async () => {
    if (!hasMore || !nextCursor || isBusy) return;

    try {
      setIsNavigating(true);

      // Fetch the next page.
      await loadMore(nextCursor );

      // Save the cursor used for the new page.
      setCursorHistory((previous) => [
        ...previous.slice(0, pageIndex + 1),
        nextCursor,
      ]);

      setPageIndex((previous) => previous + 1);

      // Clear previous page selections.
      setRowSelection({});
    } catch (error) {
      console.error("Failed to load next page:", error);
    } finally {
      setIsNavigating(false);
    }
  };

  // -----------------------------------------------
  // PREVIOUS PAGE
  // -----------------------------------------------

  const handlePreviousPage = async () => {
    if (pageIndex === 0 || isBusy) return;

    try {
      setIsNavigating(true);

      // Retrieve the cursor used to load the previous page.
      const previousCursor = cursorHistory[pageIndex - 1];

      await loadMore(previousCursor);

      setPageIndex((previous) => previous - 1);

      setRowSelection({});
    } catch (error) {
      console.error("Failed to load previous page:", error);
    } finally {
      setIsNavigating(false);
    }
  };

  // -----------------------------------------------
  // CHANGE PAGE SIZE
  // -----------------------------------------------

  const handlePageSizeChange = async (value: string) => {
    const newSize = Number(value);

    if (isBusy || newSize === pageSize) return;

    try {
      setIsNavigating(true);

      // Changing page size requires starting again.
      await loadMore(null);

      setPageSize(newSize);
      setPageIndex(0);
      setCursorHistory([null]);
      setRowSelection({});
    } catch (error) {
      console.error("Failed to change page size:", error);
    } finally {
      setIsNavigating(false);
    }
  };

  // -----------------------------------------------
  // STATUS COLORS
  // -----------------------------------------------

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/20 text-[10px]";

      case "pending":
        return "text-yellow-600 bg-yellow-50 dark:text-yellow-400 dark:bg-yellow-900/20 text-[10px]";

      case "cancelled":
        return "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20 text-[10px]";

      case "awaiting":
        return "text-indigo-500 bg-indigo-50 dark:text-blue-400 dark:bg-blue-900/20 text-[10px]";

      case "accepted":
        return "text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-900/20 text-[10px]";

      default:
        return "text-gray-600 bg-gray-50 dark:text-gray-400 dark:bg-gray-900/20 text-[10px]";
    }
  };

  // -----------------------------------------------
  // FILTER FUNCTION
  // -----------------------------------------------

  const exactFilter = (
    row: Row<OrderType>,
    columnId: string,
    value: string
  ) => {
    return row.getValue(columnId) === value;
  };

  // -----------------------------------------------
  // TABLE COLUMNS
  // -----------------------------------------------

  const columns: ColumnDef<OrderType>[] = [
    {
      id: "select",

      header: ({ table }) => (
        <div className="flex items-center justify-center px-2">
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() &&
                "indeterminate")
            }
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
            aria-label="Select all"
          />
        </div>
      ),

      cell: ({ row }) => (
        <div className="flex items-center justify-center px-2">
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) =>
              row.toggleSelected(!!value)
            }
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
        const orderId = row.getValue("orderId") as string;

        return (
          <span className="font-medium">{orderId}</span>
        );
      },

      filterFn: exactFilter,
    },

    {
      accessorKey: "client",
      header: "Nom et tel du client",

      cell: ({ row }) => {
        const order = row.original;

        return (
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              {order.client.photoPath && (
                <AvatarImage src={order.client.photoPath} />
              )}

              <AvatarFallback className="text-xs font-medium">
                {getAvatarFallback(order.client.name)}
              </AvatarFallback>
            </Avatar>

            <div className="flex flex-col">
              <span className="font-medium">
                {order.client.name}
              </span>

              <span className="text-[8px] text-muted-foreground">
                {order.client.telephone}
              </span>
            </div>
          </div>
        );
      },
    },

    {
      accessorKey: "washer",
      header: "Nom et tel du laveur",

      cell: ({ row }) => {
        const order = row.original;

        return (
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              {order.washer.photoPath && (
                <AvatarImage src={order.washer.photoPath} />
              )}

              <AvatarFallback className="text-xs font-medium">
                {getAvatarFallback(order.washer.name)}
              </AvatarFallback>
            </Avatar>

            <div className="flex flex-col">
              <span className="font-medium">
                {order.washer.name}
              </span>

              <span className="text-[8px] text-muted-foreground">
                {order.washer.telephone}
              </span>
            </div>
          </div>
        );
      },
    },

    {
      accessorKey: "total",
      header: "Total",

      cell: ({ row }) => {
        const total = row.getValue("total") as string;

        return (
          <span className="font-medium">{total} $</span>
        );
      },

      filterFn: exactFilter,
    },

    {
      accessorKey: "createdAt",
      header: "Date de creation",

      cell: ({ row }) => {
        const createdAt = row.getValue("createdAt") as string;

        return (
          <span className="text-[10px]">{createdAt}</span>
        );
      },
    },

    {
      accessorKey: "updatedAt",
      header: "Date de mis à jour",

      cell: ({ row }) => {
        const updatedAt = row.getValue("updatedAt") as string;

        return (
          <span className="text-[10px]">{updatedAt}</span>
        );
      },
    },

    {
      accessorKey: "status",
      header: "Status",

      cell: ({ row }) => {
        const status = row.getValue("status") as {
          id: OrderStatus;
          value: string;
        };

        return (
          <Badge
            variant="secondary"
            className={getStatusColor(status.value)}
          >
            {status.id === OrderStatus.COMPLETED && (
              <CheckCircle2 className="size-3 text-green-900" />
            )}

            {status.id === OrderStatus.PENDING && (
              <Clock className="size-3 text-green-900 animate-spin" />
            )}

            {status.id === OrderStatus.CANCELLED && (
              <XCircleIcon className="size-3 text-red-900" />
            )}

            {status.id === OrderStatus.AWAITING && (
              <Hourglass className="text-indigo-500 animate-spin" />
            )}

            {status.id === OrderStatus.ACCEPTED && (
              <ClipboardCheck className="text-purple-500" />
            )}

            {status.value}
          </Badge>
        );
      },

      filterFn: exactFilter,
    },

    {
      id: "actions",
      header: "Actions",

      cell: ({ row }) => {
        const order = row.original;

        const status = row.getValue("status") as {
          id: OrderStatus;
          value: string;
        };

        return (
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 cursor-pointer"
            >
              <Eye className="size-4" />
              <span className="sr-only">View order</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 cursor-pointer"
            >
              <Pencil className="size-4" />
              <span className="sr-only">Edit order</span>
            </Button>

            {hideCancelBtn.includes(status.id) && (
              <CancelDialog
                trigger={
                  <Button
                    variant="destructive"
                    className="h-6 w-6 cursor-pointer"
                  >
                    <X className="size-3" />
                  </Button>
                }
                orderId={order.orderId}
                id={order.id}
                onAction={handleCancelOrder}
              />
            )}
          </div>
        );
      },
    },
  ];

  // -----------------------------------------------
  // TANSTACK TABLE
  // -----------------------------------------------

  const table = useReactTable({
    data: orders,
    columns,

    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,

    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),

    // Backend handles pagination.
    // Do not use getPaginationRowModel().
    manualPagination: true,

    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter,
    },
  });

  // -----------------------------------------------
  // RENDER
  // -----------------------------------------------

  return (
    <div className="w-full space-y-4">

      {/* EXPORT ACTIONS */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center space-x-2">
          <ExportCsvButton action={exportCsv} />
          <ExportPdfButton action={exportPdf} />
        </div>
      </div>

      {/* TABLE */}

      <div className="rounded-md border">
        <Table>

          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="text-[10px]"
                  >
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
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  Loading orders...
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={
                    row.getIsSelected() && "selected"
                  }
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="text-[10px]"
                    >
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

      {/* PAGINATION */}

      <div className="flex items-center justify-between space-x-2 py-4">

        {/* PAGE SIZE */}

        <div className="flex items-center space-x-2">
          <Label
            htmlFor="page-size"
            className="text-[10px] font-medium"
          >
            Show
          </Label>

          <Select
            value={`${pageSize}`}
            onValueChange={handlePageSizeChange}
            disabled={isBusy}
          >
            <SelectTrigger
              className="w-20 text-[10px] cursor-pointer"
              id="page-size"
            >
              <SelectValue placeholder={pageSize} />
            </SelectTrigger>

            <SelectContent side="top">
              {[5, 10, 15, 20].map((size) => (
                <SelectItem
                  key={size}
                  value={`${size}`}
                  className="text-[10px]"
                >
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* PAGE NAVIGATION */}

        <div className="flex items-center space-x-6 lg:space-x-8">

          <div className="flex items-center space-x-2 hidden sm:block">
            <p className="text-[10px] font-medium">
              Page
            </p>

            <strong className="text-[10px]">
              {pageIndex + 1}
            </strong>
          </div>

          <div className="flex items-center space-x-2">

            <Button
              variant="outline"
              size="sm"
              onClick={handlePreviousPage}
              disabled={pageIndex === 0 || isBusy}
              className="cursor-pointer text-[10px]"
            >
              Previous
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleNextPage}
              disabled={!hasMore || isBusy}
              className="cursor-pointer text-[10px]"
            >
              Next
            </Button>

          </div>
        </div>
      </div>
    </div>
  );
}
