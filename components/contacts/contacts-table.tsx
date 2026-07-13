"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table"

import { ContactsColumnToggle } from "@/components/contacts/contacts-column-toggle"
import { ContactsFilters } from "@/components/contacts/contacts-filters"
import { FollowUpStatusBadge } from "@/components/contacts/follow-up-status-badge"
import { RelationshipScore } from "@/components/contacts/relationship-score"
import { TagPills } from "@/components/contacts/tag-pills"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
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
import { getFilterOptions } from "@/lib/data/contacts"
import {
  defaultContactColumnVisibility,
  loadContactColumnVisibility,
  saveContactColumnVisibility,
} from "@/lib/contacts-table-columns"
import {
  defaultContactFilters,
  filterContacts,
  type Contact,
  type ContactFilters,
} from "@/lib/types/contact"
import {
  ArchiveIcon,
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  EllipsisVerticalIcon,
  UploadIcon,
} from "lucide-react"

type ContactsTableProps = {
  contacts: Contact[]
  onImportClick: () => void
  onExportSelected?: (selected: Contact[]) => void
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
  contact,
  onView,
}: {
  contact: Contact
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
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={onView}>View Contact</DropdownMenuItem>
        <DropdownMenuItem>Edit Contact</DropdownMenuItem>
        <DropdownMenuItem>Add Note</DropdownMenuItem>
        <DropdownMenuItem>Schedule Meeting</DropdownMenuItem>
        <DropdownMenuItem>Create Opportunity</DropdownMenuItem>
        <DropdownMenuItem>Draft Email</DropdownMenuItem>
        <DropdownMenuItem>View Timeline</DropdownMenuItem>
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
  onViewContact: (id: string) => void
): ColumnDef<Contact>[] {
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
    id: "avatar",
    header: () => <span className="sr-only">Avatar</span>,
    enableHiding: true,
    cell: ({ row }) => (
      <Avatar className="size-8 rounded-lg">
        <AvatarImage src="" alt={row.original.name} />
        <AvatarFallback className="rounded-lg text-xs">
          {getInitials(row.original.name)}
        </AvatarFallback>
      </Avatar>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "name",
    header: "Name",
    enableHiding: true,
    cell: ({ row }) => (
      <span className="block min-w-[8rem] truncate font-medium">
        {row.original.name}
      </span>
    ),
  },
  {
    accessorKey: "jobTitle",
    header: "Job Title",
    enableHiding: true,
    cell: ({ row }) => (
      <span className="block max-w-[10rem] truncate text-sm">
        {row.original.jobTitle}
      </span>
    ),
  },
  {
    accessorKey: "organization",
    header: "Organization",
    enableHiding: true,
    cell: ({ row }) => (
      <span className="block max-w-[9rem] truncate font-medium">
        {row.original.organization}
      </span>
    ),
  },
  {
    accessorKey: "category",
    header: "Category",
    enableHiding: true,
    cell: ({ row }) => (
      <Badge variant="outline" className="font-normal">
        {row.original.category}
      </Badge>
    ),
  },
  {
    accessorKey: "buyerRole",
    header: "Buyer Role",
    enableHiding: true,
    cell: ({ row }) => (
      <span className="block max-w-[8rem] truncate text-sm text-muted-foreground">
        {row.original.buyerRole}
      </span>
    ),
  },
  {
    accessorKey: "owner",
    header: "Owner",
    enableHiding: true,
    cell: ({ row }) => <span className="text-sm">{row.original.owner}</span>,
  },
  {
    accessorKey: "email",
    header: "Email",
    enableHiding: true,
    cell: ({ row }) => (
      <span className="block max-w-[11rem] truncate text-sm text-muted-foreground">
        {row.original.email ?? "—"}
      </span>
    ),
  },
  {
    accessorKey: "phone",
    header: "Phone",
    enableHiding: true,
    cell: ({ row }) => (
      <span className="block max-w-[9rem] truncate text-sm text-muted-foreground">
        {row.original.phone ?? "—"}
      </span>
    ),
  },
  {
    accessorKey: "relationshipScore",
    header: "Relationship Score",
    enableHiding: true,
    cell: ({ row }) => (
      <RelationshipScore score={row.original.relationshipScore} />
    ),
  },
  {
    accessorKey: "lastInteraction",
    header: "Last Interaction",
    enableHiding: true,
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">
        {row.original.lastInteraction}
      </span>
    ),
  },
  {
    accessorKey: "nextTouch",
    header: "Next Touch",
    enableHiding: true,
    cell: ({ row }) => (
      <span className="text-sm">{row.original.nextTouch}</span>
    ),
  },
  {
    accessorKey: "followUpStatus",
    header: "Follow-up Status",
    enableHiding: true,
    cell: ({ row }) => (
      <FollowUpStatusBadge status={row.original.followUpStatus} />
    ),
  },
  {
    accessorKey: "openOpportunities",
    header: "Open Opportunities",
    enableHiding: true,
    cell: ({ row }) => (
      <Badge
        variant={row.original.openOpportunities > 0 ? "secondary" : "outline"}
        className="tabular-nums"
      >
        {row.original.openOpportunities}
      </Badge>
    ),
  },
  {
    accessorKey: "tags",
    header: "Tags",
    enableHiding: true,
    cell: ({ row }) => <TagPills tags={row.original.tags} />,
    enableSorting: false,
  },
  {
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    cell: ({ row }) => (
      <RowActionsMenu
        contact={row.original}
        onView={() => onViewContact(row.original.id)}
      />
    ),
    enableSorting: false,
  },
  ]
}

export function ContactsTable({
  contacts,
  onImportClick,
  onExportSelected,
}: ContactsTableProps) {
  const router = useRouter()
  const [filters, setFilters] =
    React.useState<ContactFilters>(defaultContactFilters)
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>(defaultContactColumnVisibility)
  const [columnsHydrated, setColumnsHydrated] = React.useState(false)
  const [rowSelection, setRowSelection] = React.useState({})
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  })

  const filterOptions = React.useMemo(
    () => getFilterOptions(contacts),
    [contacts]
  )

  const filteredContacts = React.useMemo(
    () => filterContacts(contacts, filters),
    [contacts, filters]
  )

  const columns = React.useMemo(
    () => createColumns((id) => router.push(`/contacts/${id}`)),
    [router]
  )

  React.useEffect(() => {
    setColumnVisibility(loadContactColumnVisibility())
    setColumnsHydrated(true)
  }, [])

  React.useEffect(() => {
    if (columnsHydrated) {
      saveContactColumnVisibility(columnVisibility)
    }
  }, [columnVisibility, columnsHydrated])

  const table = useReactTable({
    data: filteredContacts,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      pagination,
    },
    enableRowSelection: true,
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getRowId: (row) => row.id,
  })

  const selectedCount = table.getFilteredSelectedRowModel().rows.length
  const selectedContacts = table
    .getFilteredSelectedRowModel()
    .rows.map((row) => row.original)

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <ContactsFilters
        filters={filters}
        onChange={setFilters}
        owners={filterOptions.owners}
        organizations={filterOptions.organizations}
        endActions={
          <>
            <ContactsColumnToggle table={table} />
            <Label htmlFor="sort-by" className="sr-only">
              Sort by
            </Label>
            <Select
              value={
                sorting[0]
                  ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
                  : "newest"
              }
              onValueChange={(value) => {
                if (!value || value === "newest") {
                  setSorting([])
                  return
                }

                const [id, direction] = value.split(":")
                setSorting([{ id, desc: direction === "desc" }])
              }}
              items={[
                { label: "Newest", value: "newest" },
                { label: "Name A–Z", value: "name:asc" },
                { label: "Organization", value: "organization:asc" },
                { label: "Highest Score", value: "relationshipScore:desc" },
              ]}
            >
              <SelectTrigger id="sort-by" className="w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="name:asc">Name A–Z</SelectItem>
                  <SelectItem value="organization:asc">Organization</SelectItem>
                  <SelectItem value="relationshipScore:desc">
                    Highest Score
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </>
        }
      />

      {selectedCount > 0 ? (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border bg-muted/30 px-4 py-3 text-sm">
          <span className="font-medium">
            {selectedCount} contact{selectedCount === 1 ? "" : "s"} selected
          </span>
          <Button size="sm" variant="outline">
            Assign Owner
          </Button>
          <Button size="sm" variant="outline">
            Add Tags
          </Button>
          <Button size="sm" variant="outline">
            <CalendarIcon />
            Schedule Follow-up
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onExportSelected?.(selectedContacts)}
          >
            Export
          </Button>
          <Button size="sm" variant="outline">
            Delete
          </Button>
          <Button size="sm" variant="outline">
            <ArchiveIcon />
            Archive
          </Button>
        </div>
      ) : null}

      <div className="min-w-0 max-w-full overflow-x-auto rounded-xl border shadow-sm">
        <Table className="w-full min-w-[56rem]">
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
                  className="cursor-pointer transition-all duration-200 hover:bg-muted/40 hover:shadow-sm"
                  onClick={() => router.push(`/contacts/${row.original.id}`)}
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
                    <p className="text-base font-medium">No contacts found</p>
                    <p className="max-w-sm text-sm text-muted-foreground">
                      Try changing filters or import contacts from a JSON file.
                    </p>
                    <Button size="sm" variant="outline" onClick={onImportClick}>
                      <UploadIcon data-icon="inline-start" />
                      Import Contacts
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
          {filteredContacts.length} of {contacts.length} results
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor="rows-per-page" className="text-sm font-medium">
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
              <SelectTrigger size="sm" className="w-20" id="rows-per-page">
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
