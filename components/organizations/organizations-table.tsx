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

import { OrganizationsFilters } from "@/components/organizations/organizations-filters"
import { RelationshipBadge } from "@/components/organizations/relationship-badge"
import { StatusBadge } from "@/components/organizations/status-badge"
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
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
import { getOrganizationFilterOptions } from "@/lib/data/organizations"
import {
  defaultOrganizationFilters,
  filterOrganizations,
  type Organization,
  type OrganizationFilters,
} from "@/lib/types/organization"
import {
  ArchiveIcon,
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  EllipsisVerticalIcon,
  HandshakeIcon,
  PlusIcon,
  StickyNoteIcon,
  UploadIcon,
} from "lucide-react"

type OrganizationsTableProps = {
  organizations: Organization[]
  onImportClick: () => void
  onExportSelected?: (selected: Organization[]) => void
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

function RowActionsMenu({
  onView,
}: {
  onView: () => void
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className="flex size-8 text-muted-foreground data-open:bg-muted"
            size="icon"
            onClick={(event) => event.stopPropagation()}
          />
        }
      >
        <EllipsisVerticalIcon />
        <span className="sr-only">Open menu</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuItem onClick={onView}>View Organization</DropdownMenuItem>
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuItem>
          <HandshakeIcon />
          Create Opportunity
        </DropdownMenuItem>
        <DropdownMenuItem>
          <PlusIcon />
          Add Contact
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CalendarIcon />
          Schedule Meeting
        </DropdownMenuItem>
        <DropdownMenuItem>
          <StickyNoteIcon />
          Add Note
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <ArchiveIcon />
          Archive
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function createColumns(
  onViewOrganization: (org: Organization) => void
): ColumnDef<Organization>[] {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <div className="flex items-center justify-center">
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            indeterminate={
              table.getIsSomePageRowsSelected() &&
              !table.getIsAllPageRowsSelected()
            }
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all"
          />
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center justify-center">
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ),
      enableSorting: false,
    },
    {
      id: "logo",
      header: () => <span className="sr-only">Logo</span>,
      cell: ({ row }) => (
        <Avatar className="size-8 rounded-lg">
          <AvatarFallback className="rounded-lg text-xs font-medium">
            {getInitials(row.original.name)}
          </AvatarFallback>
        </Avatar>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "name",
      header: "Organization",
      cell: ({ row }) => (
        <span className="block min-w-[8rem] font-medium">
          {row.original.name}
        </span>
      ),
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => (
        <span className="block max-w-[9rem] text-sm text-muted-foreground">
          {row.original.type}
        </span>
      ),
    },
    {
      accessorKey: "industry",
      header: "Industry",
      cell: ({ row }) => (
        <span className="block max-w-[10rem] text-sm">
          {row.original.industry}
        </span>
      ),
    },
    {
      accessorKey: "commodityFocus",
      header: "Commodity Focus",
      cell: ({ row }) => (
        <Badge variant="outline" className="font-normal">
          {row.original.commodityFocus}
        </Badge>
      ),
    },
    {
      accessorKey: "country",
      header: "Country",
      cell: ({ row }) => (
        <span className="text-sm">{row.original.country}</span>
      ),
    },
    {
      accessorKey: "owner",
      header: "Primary Owner",
      cell: ({ row }) => (
        <span className="text-sm">{row.original.owner}</span>
      ),
    },
    {
      accessorKey: "contacts",
      header: "Contacts",
      cell: ({ row }) => (
        <span className="text-sm tabular-nums">{row.original.contacts}</span>
      ),
    },
    {
      accessorKey: "openOpportunities",
      header: "Open Opportunities",
      cell: ({ row }) => (
        <Badge
          variant={
            row.original.openOpportunities > 0 ? "secondary" : "outline"
          }
          className="tabular-nums"
        >
          {row.original.openOpportunities}
        </Badge>
      ),
    },
    {
      accessorKey: "lastInteraction",
      header: "Last Interaction",
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {row.original.lastInteraction}
        </span>
      ),
    },
    {
      accessorKey: "relationshipScore",
      header: "Relationship Health",
      cell: ({ row }) => (
        <RelationshipBadge
          health={row.original.relationshipHealth}
          score={row.original.relationshipScore}
          compact
        />
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <StatusBadge status={row.original.status} />,
    },
    {
      id: "actions",
      header: () => <span className="sr-only">Actions</span>,
      cell: ({ row }) => (
        <RowActionsMenu onView={() => onViewOrganization(row.original)} />
      ),
      enableSorting: false,
    },
  ]
}

export function OrganizationsTable({
  organizations,
  onImportClick,
  onExportSelected,
}: OrganizationsTableProps) {
  const router = useRouter()
  const [filters, setFilters] = React.useState<OrganizationFilters>(
    defaultOrganizationFilters
  )
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "lastUpdated", desc: true },
  ])
  const [rowSelection, setRowSelection] = React.useState({})
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  })

  const filterOptions = React.useMemo(
    () => getOrganizationFilterOptions(organizations),
    [organizations]
  )

  const filteredOrganizations = React.useMemo(
    () => filterOrganizations(organizations, filters),
    [organizations, filters]
  )

  const sortedData = React.useMemo(() => {
    if (!sorting.length) {
      return [...filteredOrganizations].sort(
        (a, b) =>
          new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
      )
    }

    const { id, desc } = sorting[0]
    return [...filteredOrganizations].sort((a, b) => {
      const aVal = a[id as keyof Organization]
      const bVal = b[id as keyof Organization]

      if (typeof aVal === "number" && typeof bVal === "number") {
        return desc ? bVal - aVal : aVal - bVal
      }

      return desc
        ? String(bVal).localeCompare(String(aVal))
        : String(aVal).localeCompare(String(bVal))
    })
  }, [filteredOrganizations, sorting])

  const openOrganization = React.useCallback(
    (org: Organization) => router.push(`/organizations/${org.id}`),
    [router]
  )

  const columns = React.useMemo(
    () => createColumns(openOrganization),
    [openOrganization]
  )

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
    getRowId: (row) => row.id,
  })

  const selectedCount = table.getFilteredSelectedRowModel().rows.length
  const selectedOrganizations = table
    .getFilteredSelectedRowModel()
    .rows.map((row) => row.original)

  return (
    <div className="flex min-w-0 flex-col gap-4">
        <OrganizationsFilters
          filters={filters}
          onChange={setFilters}
          owners={filterOptions.owners}
          industries={filterOptions.industries}
          countries={filterOptions.countries}
          tags={filterOptions.tags}
          endActions={
            <>
              <Label htmlFor="org-sort-by" className="sr-only">
                Sort by
              </Label>
              <Select
                value={
                  sorting[0]
                    ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
                    : "lastUpdated:desc"
                }
                onValueChange={(value) => {
                  if (!value) return
                  const [id, direction] = value.split(":")
                  setSorting([{ id, desc: direction === "desc" }])
                }}
                items={[
                  { label: "Recently Updated", value: "lastUpdated:desc" },
                  { label: "Alphabetical", value: "name:asc" },
                  { label: "Most Contacts", value: "contacts:desc" },
                  { label: "Most Opportunities", value: "openOpportunities:desc" },
                  { label: "Newest", value: "dateAdded:desc" },
                ]}
              >
                <SelectTrigger id="org-sort-by" className="w-44">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="lastUpdated:desc">
                      Recently Updated
                    </SelectItem>
                    <SelectItem value="name:asc">Alphabetical</SelectItem>
                    <SelectItem value="contacts:desc">Most Contacts</SelectItem>
                    <SelectItem value="openOpportunities:desc">
                      Most Opportunities
                    </SelectItem>
                    <SelectItem value="dateAdded:desc">Newest</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </>
          }
        />

        {selectedCount > 0 ? (
          <div className="flex flex-wrap items-center gap-2 rounded-xl border bg-muted/30 px-4 py-3 text-sm">
            <span className="font-medium">
              {selectedCount} organization{selectedCount === 1 ? "" : "s"}{" "}
              selected
            </span>
            <Button size="sm" variant="outline">
              Assign Owner
            </Button>
            <Button size="sm" variant="outline">
              Add Tags
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onExportSelected?.(selectedOrganizations)}
            >
              Export
            </Button>
            <Button size="sm" variant="outline">
              <ArchiveIcon />
              Archive
            </Button>
            <Button size="sm" variant="outline">
              Delete
            </Button>
          </div>
        ) : null}

        <div className="min-w-0 max-w-full overflow-x-auto rounded-xl border shadow-sm">
          <Table className="w-full min-w-[72rem]">
            <TableHeader className="bg-muted/50">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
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
                    className="cursor-pointer transition-all duration-200 hover:bg-muted/40"
                    onClick={() => openOrganization(row.original)}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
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
                  <TableCell colSpan={columns.length} className="h-48">
                    <div className="flex flex-col items-center justify-center gap-3 text-center">
                      <p className="text-base font-medium">
                        No organizations found
                      </p>
                      <p className="max-w-sm text-sm text-muted-foreground">
                        Try changing filters or import organizations.
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={onImportClick}
                      >
                        <UploadIcon data-icon="inline-start" />
                        Import Organizations
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            {table.getFilteredSelectedRowModel().rows.length} of{" "}
            {table.getFilteredRowModel().rows.length} row(s) selected ·{" "}
            {filteredOrganizations.length} of {organizations.length} results
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Label htmlFor="org-rows-per-page" className="text-sm font-medium">
                Rows per page
              </Label>
              <Select
                value={`${table.getState().pagination.pageSize}`}
                onValueChange={(value) => table.setPageSize(Number(value))}
                items={[10, 25, 50, 100].map((pageSize) => ({
                  label: `${pageSize}`,
                  value: `${pageSize}`,
                }))}
              >
                <SelectTrigger
                  size="sm"
                  className="w-20"
                  id="org-rows-per-page"
                >
                  <SelectValue
                    placeholder={table.getState().pagination.pageSize}
                  />
                </SelectTrigger>
                <SelectContent side="top">
                  <SelectGroup>
                    {[10, 25, 50, 100].map((pageSize) => (
                      <SelectItem key={pageSize} value={`${pageSize}`}>
                        {pageSize}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-1">
              <span className="mr-2 text-sm font-medium">
                Page {table.getState().pagination.pageIndex + 1} of{" "}
                {table.getPageCount() || 1}
              </span>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => table.setPageIndex(0)}
                disabled={!table.getCanPreviousPage()}
              >
                <ChevronsLeftIcon />
              </Button>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                <ChevronLeftIcon />
              </Button>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                <ChevronRightIcon />
              </Button>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                disabled={!table.getCanNextPage()}
              >
                <ChevronsRightIcon />
              </Button>
            </div>
          </div>
        </div>
    </div>
  )
}
