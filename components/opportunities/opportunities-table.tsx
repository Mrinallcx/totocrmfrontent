"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table"

import { OpportunitiesFilters } from "@/components/opportunities/opportunities-filters"
import { PriorityBadge, StageBadge } from "@/components/opportunities/opportunity-badges"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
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
import { getOpportunityFilterOptions } from "@/lib/data/opportunities"
import {
  defaultOpportunityFilters,
  filterOpportunities,
  type Opportunity,
  type OpportunityFilters,
} from "@/lib/types/opportunity"
import {
  ArchiveIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  EllipsisVerticalIcon,
} from "lucide-react"

function createColumns(onView: (opp: Opportunity) => void): ColumnDef<Opportunity>[] {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
          onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(v) => row.toggleSelected(!!v)}
          onClick={(e) => e.stopPropagation()}
        />
      ),
      enableSorting: false,
    },
    {
      accessorKey: "name",
      header: "Opportunity",
      cell: ({ row }) => <span className="font-medium">{row.original.name}</span>,
    },
    {
      accessorKey: "organization",
      header: "Organization",
      cell: ({ row }) => <span className="text-sm">{row.original.organization}</span>,
    },
    {
      accessorKey: "stage",
      header: "Stage",
      cell: ({ row }) => <StageBadge stage={row.original.stage} />,
    },
    {
      accessorKey: "priority",
      header: "Priority",
      cell: ({ row }) => <PriorityBadge priority={row.original.priority} />,
    },
    {
      accessorKey: "dealSize",
      header: "Deal Size",
      cell: ({ row }) => <span className="tabular-nums">{row.original.dealSize}</span>,
    },
    {
      accessorKey: "expectedFee",
      header: "Expected Fee",
      cell: ({ row }) => <span className="tabular-nums">{row.original.expectedFee}</span>,
    },
    {
      accessorKey: "probability",
      header: "Probability",
      cell: ({ row }) => <span className="tabular-nums">{row.original.probability}%</span>,
    },
    {
      accessorKey: "owner",
      header: "Owner",
    },
    {
      accessorKey: "expectedClose",
      header: "Expected Close",
      cell: ({ row }) => <span className="text-sm text-muted-foreground">{row.original.expectedClose}</span>,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <Badge variant="outline">{row.original.status}</Badge>,
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon" className="size-8" onClick={(e) => e.stopPropagation()} />
            }
          >
            <EllipsisVerticalIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onView(row.original)}>View Deal</DropdownMenuItem>
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem>Move Stage</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem><ArchiveIcon />Archive</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
      enableSorting: false,
    },
  ]
}

export function OpportunitiesTable({
  opportunities,
  onExportSelected,
}: {
  opportunities: Opportunity[]
  onExportSelected?: (selected: Opportunity[]) => void
}) {
  const router = useRouter()
  const [filters, setFilters] = React.useState<OpportunityFilters>(defaultOpportunityFilters)
  const [sorting, setSorting] = React.useState<SortingState>([{ id: "probability", desc: true }])
  const [rowSelection, setRowSelection] = React.useState({})
  const [pagination, setPagination] = React.useState({ pageIndex: 0, pageSize: 10 })

  const filterOptions = React.useMemo(() => getOpportunityFilterOptions(opportunities), [opportunities])
  const filtered = React.useMemo(() => filterOpportunities(opportunities, filters), [opportunities, filters])

  const sortedData = React.useMemo(() => {
    if (!sorting.length) return filtered
    const { id, desc } = sorting[0]
    return [...filtered].sort((a, b) => {
      const av = a[id as keyof Opportunity]
      const bv = b[id as keyof Opportunity]
      if (typeof av === "number" && typeof bv === "number") return desc ? bv - av : av - bv
      return desc ? String(bv).localeCompare(String(av)) : String(av).localeCompare(String(bv))
    })
  }, [filtered, sorting])

  const openDeal = React.useCallback((opp: Opportunity) => router.push(`/opportunities/${opp.id}`), [router])
  const columns = React.useMemo(() => createColumns(openDeal), [openDeal])

  const table = useReactTable({
    data: sortedData,
    columns,
    state: { sorting, rowSelection, pagination },
    enableRowSelection: true,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getRowId: (r) => r.id,
  })

  const selected = table.getFilteredSelectedRowModel().rows.map((r) => r.original)

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <OpportunitiesFilters
        filters={filters}
        onChange={setFilters}
        owners={filterOptions.owners}
        organizations={filterOptions.organizations}
        commodities={filterOptions.commodities}
        endActions={
          <Select
            value={sorting[0] ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}` : "probability:desc"}
            onValueChange={(v) => {
              if (!v) return
              const [id, dir] = v.split(":")
              setSorting([{ id, desc: dir === "desc" }])
            }}
          >
            <SelectTrigger className="w-40"><SelectValue placeholder="Sort" /></SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="probability:desc">Highest Probability</SelectItem>
                <SelectItem value="name:asc">Name A–Z</SelectItem>
                <SelectItem value="expectedClose:asc">Close Date</SelectItem>
                <SelectItem value="dealSize:desc">Largest Deal</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        }
      />

      {selected.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border bg-muted/30 px-4 py-3 text-sm">
          <span className="font-medium">{selected.length} selected</span>
          <Button size="sm" variant="outline" onClick={() => onExportSelected?.(selected)}>Export</Button>
          <Button size="sm" variant="outline">Move Stage</Button>
          <Button size="sm" variant="outline"><ArchiveIcon />Archive</Button>
        </div>
      ) : null}

      <div className="min-w-0 overflow-x-auto rounded-xl border shadow-sm">
        <Table className="min-w-[64rem]">
          <TableHeader className="bg-muted/50">
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((h) => (
                  <TableHead key={h.id}>
                    {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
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
                  className="cursor-pointer hover:bg-muted/40"
                  onClick={() => openDeal(row.original)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-40 text-center text-muted-foreground">
                  No opportunities found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {filtered.length} of {opportunities.length} results
        </p>
        <div className="flex items-center gap-4">
          <Label className="text-sm">Rows</Label>
          <Select value={`${pagination.pageSize}`} onValueChange={(v) => table.setPageSize(Number(v))}>
            <SelectTrigger size="sm" className="w-20"><SelectValue /></SelectTrigger>
            <SelectContent>
              {[10, 25, 50].map((n) => <SelectItem key={n} value={`${n}`}>{n}</SelectItem>)}
            </SelectContent>
          </Select>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon-sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}><ChevronLeftIcon /></Button>
            <Button variant="outline" size="icon-sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}><ChevronRightIcon /></Button>
          </div>
        </div>
      </div>
    </div>
  )
}
