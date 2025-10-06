"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, ChevronLeft, ChevronRight, Plus, Pencil, Trash2, Settings } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface Member {
  id: number
  name: string
  email: string
  phone: string
  membershipType: string
  status: "Active" | "Inactive"
  nextRenewal: string
  joinDate: string
  branchId: string
}

interface MembershipType {
  id: number
  name: string
  price: number
  duration: number // in months
  description: string
}

const branches = [
  { id: "1", name: "Downtown Branch" },
  { id: "2", name: "Uptown Branch" },
  { id: "3", name: "Westside Branch" },
]

const initialMembershipTypes: MembershipType[] = [
  { id: 1, name: "Basic", price: 29.99, duration: 1, description: "Access to gym equipment" },
  { id: 2, name: "Standard", price: 49.99, duration: 1, description: "Gym equipment + group classes" },
  { id: 3, name: "Premium", price: 79.99, duration: 1, description: "All access + personal training" },
]

const initialMembers: Member[] = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    phone: "(555) 123-4567",
    membershipType: "Premium",
    status: "Active",
    nextRenewal: "2025-12-15",
    joinDate: "2024-01-15",
    branchId: "1", // Downtown Branch
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "(555) 234-5678",
    membershipType: "Basic",
    status: "Active",
    nextRenewal: "2025-11-20",
    joinDate: "2024-02-20",
    branchId: "1", // Downtown Branch
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael@example.com",
    phone: "(555) 345-6789",
    membershipType: "Premium",
    status: "Active",
    nextRenewal: "2025-12-01",
    joinDate: "2024-01-01",
    branchId: "2", // Uptown Branch
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@example.com",
    phone: "(555) 456-7890",
    membershipType: "Standard",
    status: "Inactive",
    nextRenewal: "2025-10-10",
    joinDate: "2023-10-10",
    branchId: "2", // Uptown Branch
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david@example.com",
    phone: "(555) 567-8901",
    membershipType: "Premium",
    status: "Active",
    nextRenewal: "2025-12-25",
    joinDate: "2024-03-25",
    branchId: "3", // Westside Branch
  },
  {
    id: 6,
    name: "Lisa Anderson",
    email: "lisa@example.com",
    phone: "(555) 678-9012",
    membershipType: "Basic",
    status: "Active",
    nextRenewal: "2025-11-15",
    joinDate: "2024-04-15",
    branchId: "1", // Downtown Branch
  },
  {
    id: 7,
    name: "James Taylor",
    email: "james@example.com",
    phone: "(555) 789-0123",
    membershipType: "Standard",
    status: "Active",
    nextRenewal: "2025-12-05",
    joinDate: "2024-05-05",
    branchId: "2", // Uptown Branch
  },
  {
    id: 8,
    name: "Jennifer Martinez",
    email: "jennifer@example.com",
    phone: "(555) 890-1234",
    membershipType: "Premium",
    status: "Active",
    nextRenewal: "2025-12-18",
    joinDate: "2024-01-18",
    branchId: "3", // Westside Branch
  },
]

const ITEMS_PER_PAGE = 8

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>(initialMembers)
  const [membershipTypes, setMembershipTypes] = useState<MembershipType[]>(initialMembershipTypes)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [membershipFilter, setMembershipFilter] = useState("all")
  const [branchFilter, setBranchFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)

  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false)
  const [isEditMemberOpen, setIsEditMemberOpen] = useState(false)
  const [isDeleteMemberOpen, setIsDeleteMemberOpen] = useState(false)
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)

  const [isMembershipTypesOpen, setIsMembershipTypesOpen] = useState(false)
  const [isAddTypeOpen, setIsAddTypeOpen] = useState(false)
  const [isEditTypeOpen, setIsEditTypeOpen] = useState(false)
  const [isDeleteTypeOpen, setIsDeleteTypeOpen] = useState(false)
  const [selectedType, setSelectedType] = useState<MembershipType | null>(null)

  const [memberForm, setMemberForm] = useState({
    name: "",
    email: "",
    phone: "",
    membershipType: "Basic",
    status: "Active" as "Active" | "Inactive",
    nextRenewal: "",
    joinDate: "",
    branchId: "1",
  })

  const [typeForm, setTypeForm] = useState({
    name: "",
    price: "",
    duration: "",
    description: "",
  })

  const handleAddMember = () => {
    const newMember: Member = {
      id: Math.max(...members.map((m) => m.id), 0) + 1,
      ...memberForm,
    }
    setMembers([...members, newMember])
    setIsAddMemberOpen(false)
    resetMemberForm()
  }

  const handleEditMember = () => {
    if (!selectedMember) return
    setMembers(members.map((m) => (m.id === selectedMember.id ? { ...selectedMember, ...memberForm } : m)))
    setIsEditMemberOpen(false)
    setSelectedMember(null)
    resetMemberForm()
  }

  const handleDeleteMember = () => {
    if (!selectedMember) return
    setMembers(members.filter((m) => m.id !== selectedMember.id))
    setIsDeleteMemberOpen(false)
    setSelectedMember(null)
  }

  const openEditMember = (member: Member) => {
    setSelectedMember(member)
    setMemberForm({
      name: member.name,
      email: member.email,
      phone: member.phone,
      membershipType: member.membershipType,
      status: member.status,
      nextRenewal: member.nextRenewal,
      joinDate: member.joinDate,
      branchId: member.branchId,
    })
    setIsEditMemberOpen(true)
  }

  const openDeleteMember = (member: Member) => {
    setSelectedMember(member)
    setIsDeleteMemberOpen(true)
  }

  const resetMemberForm = () => {
    setMemberForm({
      name: "",
      email: "",
      phone: "",
      membershipType: "Basic",
      status: "Active",
      nextRenewal: "",
      joinDate: "",
      branchId: "1",
    })
  }

  const handleAddType = () => {
    const newType: MembershipType = {
      id: Math.max(...membershipTypes.map((t) => t.id), 0) + 1,
      name: typeForm.name,
      price: Number.parseFloat(typeForm.price),
      duration: Number.parseInt(typeForm.duration),
      description: typeForm.description,
    }
    setMembershipTypes([...membershipTypes, newType])
    setIsAddTypeOpen(false)
    resetTypeForm()
  }

  const handleEditType = () => {
    if (!selectedType) return
    setMembershipTypes(
      membershipTypes.map((t) =>
        t.id === selectedType.id
          ? {
              ...t,
              name: typeForm.name,
              price: Number.parseFloat(typeForm.price),
              duration: Number.parseInt(typeForm.duration),
              description: typeForm.description,
            }
          : t,
      ),
    )
    setIsEditTypeOpen(false)
    setSelectedType(null)
    resetTypeForm()
  }

  const handleDeleteType = () => {
    if (!selectedType) return
    setMembershipTypes(membershipTypes.filter((t) => t.id !== selectedType.id))
    setIsDeleteTypeOpen(false)
    setSelectedType(null)
  }

  const openEditType = (type: MembershipType) => {
    setSelectedType(type)
    setTypeForm({
      name: type.name,
      price: type.price.toString(),
      duration: type.duration.toString(),
      description: type.description,
    })
    setIsEditTypeOpen(true)
  }

  const openDeleteType = (type: MembershipType) => {
    setSelectedType(type)
    setIsDeleteTypeOpen(true)
  }

  const resetTypeForm = () => {
    setTypeForm({
      name: "",
      price: "",
      duration: "",
      description: "",
    })
  }

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.email.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === "all" || member.status.toLowerCase() === statusFilter.toLowerCase()
      const matchesMembership =
        membershipFilter === "all" || member.membershipType.toLowerCase() === membershipFilter.toLowerCase()
      const matchesBranch = branchFilter === "all" || member.branchId === branchFilter

      return matchesSearch && matchesStatus && matchesMembership && matchesBranch
    })
  }, [searchQuery, statusFilter, membershipFilter, branchFilter, members])

  const totalPages = Math.ceil(filteredMembers.length / ITEMS_PER_PAGE)
  const paginatedMembers = filteredMembers.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-sans font-bold tracking-tight text-balance">Members</h2>
          <p className="text-muted-foreground">Manage your gym members and their memberships.</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isMembershipTypesOpen} onOpenChange={setIsMembershipTypesOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Settings className="mr-2 h-4 w-4" />
                Membership Types
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Manage Membership Types</DialogTitle>
                <DialogDescription>Add, edit, or remove membership types and their pricing.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Dialog open={isAddTypeOpen} onOpenChange={setIsAddTypeOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Membership Type
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Membership Type</DialogTitle>
                      <DialogDescription>Create a new membership type with pricing.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="type-name">Name</Label>
                        <Input
                          id="type-name"
                          value={typeForm.name}
                          onChange={(e) => setTypeForm({ ...typeForm, name: e.target.value })}
                          placeholder="e.g., Premium"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="type-price">Price ($)</Label>
                          <Input
                            id="type-price"
                            type="number"
                            step="0.01"
                            value={typeForm.price}
                            onChange={(e) => setTypeForm({ ...typeForm, price: e.target.value })}
                            placeholder="79.99"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="type-duration">Duration (months)</Label>
                          <Input
                            id="type-duration"
                            type="number"
                            value={typeForm.duration}
                            onChange={(e) => setTypeForm({ ...typeForm, duration: e.target.value })}
                            placeholder="1"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="type-description">Description</Label>
                        <Input
                          id="type-description"
                          value={typeForm.description}
                          onChange={(e) => setTypeForm({ ...typeForm, description: e.target.value })}
                          placeholder="What's included in this membership"
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsAddTypeOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleAddType}>Add Type</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {membershipTypes.map((type) => (
                        <TableRow key={type.id}>
                          <TableCell className="font-medium">{type.name}</TableCell>
                          <TableCell>${type.price.toFixed(2)}</TableCell>
                          <TableCell>
                            {type.duration} month{type.duration > 1 ? "s" : ""}
                          </TableCell>
                          <TableCell className="text-muted-foreground">{type.description}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="ghost" size="sm" onClick={() => openEditType(type)}>
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => openDeleteType(type)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isAddMemberOpen} onOpenChange={setIsAddMemberOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Member
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Member</DialogTitle>
                <DialogDescription>Create a new member profile with membership details.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={memberForm.name}
                    onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                    placeholder="John Smith"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={memberForm.email}
                      onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })}
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={memberForm.phone}
                      onChange={(e) => setMemberForm({ ...memberForm, phone: e.target.value })}
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="branch">Branch</Label>
                  <Select
                    value={memberForm.branchId}
                    onValueChange={(value) => setMemberForm({ ...memberForm, branchId: value })}
                  >
                    <SelectTrigger id="branch">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {branches.map((branch) => (
                        <SelectItem key={branch.id} value={branch.id}>
                          {branch.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="membership">Membership Type</Label>
                    <Select
                      value={memberForm.membershipType}
                      onValueChange={(value) => setMemberForm({ ...memberForm, membershipType: value })}
                    >
                      <SelectTrigger id="membership">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {membershipTypes.map((type) => (
                          <SelectItem key={type.id} value={type.name}>
                            {type.name} - ${type.price}/mo
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select
                      value={memberForm.status}
                      onValueChange={(value) =>
                        setMemberForm({ ...memberForm, status: value as "Active" | "Inactive" })
                      }
                    >
                      <SelectTrigger id="status">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="joinDate">Join Date</Label>
                    <Input
                      id="joinDate"
                      type="date"
                      value={memberForm.joinDate}
                      onChange={(e) => setMemberForm({ ...memberForm, joinDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="renewal">Next Renewal</Label>
                    <Input
                      id="renewal"
                      type="date"
                      value={memberForm.nextRenewal}
                      onChange={(e) => setMemberForm({ ...memberForm, nextRenewal: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddMemberOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddMember}>Add Member</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Member Directory</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search and Filters */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setCurrentPage(1)
                }}
                className="pl-9"
              />
            </div>
            <Select
              value={branchFilter}
              onValueChange={(value) => {
                setBranchFilter(value)
                setCurrentPage(1)
              }}
            >
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Branch" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Branches</SelectItem>
                {branches.map((branch) => (
                  <SelectItem key={branch.id} value={branch.id}>
                    {branch.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={statusFilter}
              onValueChange={(value) => {
                setStatusFilter(value)
                setCurrentPage(1)
              }}
            >
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={membershipFilter}
              onValueChange={(value) => {
                setMembershipFilter(value)
                setCurrentPage(1)
              }}
            >
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Membership" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {membershipTypes.map((type) => (
                  <SelectItem key={type.id} value={type.name.toLowerCase()}>
                    {type.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead>Membership Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Next Renewal</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedMembers.length > 0 ? (
                  paginatedMembers.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell className="font-medium">{member.name}</TableCell>
                      <TableCell className="text-muted-foreground">{member.email}</TableCell>
                      <TableCell className="text-muted-foreground">{member.phone}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {branches.find((b) => b.id === member.branchId)?.name || "Unknown"}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{member.membershipType}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={member.status === "Active" ? "default" : "secondary"}>{member.status}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{member.nextRenewal}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" onClick={() => openEditMember(member)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => openDeleteMember(member)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                      No members found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {filteredMembers.length > 0 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to{" "}
                {Math.min(currentPage * ITEMS_PER_PAGE, filteredMembers.length)} of {filteredMembers.length} members
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className="w-8"
                    >
                      {page}
                    </Button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isEditMemberOpen} onOpenChange={setIsEditMemberOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Member</DialogTitle>
            <DialogDescription>Update member information and membership details.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Full Name</Label>
              <Input
                id="edit-name"
                value={memberForm.name}
                onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-email">Email</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={memberForm.email}
                  onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-phone">Phone</Label>
                <Input
                  id="edit-phone"
                  value={memberForm.phone}
                  onChange={(e) => setMemberForm({ ...memberForm, phone: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-branch">Branch</Label>
              <Select
                value={memberForm.branchId}
                onValueChange={(value) => setMemberForm({ ...memberForm, branchId: value })}
              >
                <SelectTrigger id="edit-branch">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {branches.map((branch) => (
                    <SelectItem key={branch.id} value={branch.id}>
                      {branch.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-membership">Membership Type</Label>
                <Select
                  value={memberForm.membershipType}
                  onValueChange={(value) => setMemberForm({ ...memberForm, membershipType: value })}
                >
                  <SelectTrigger id="edit-membership">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {membershipTypes.map((type) => (
                      <SelectItem key={type.id} value={type.name}>
                        {type.name} - ${type.price}/mo
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-status">Status</Label>
                <Select
                  value={memberForm.status}
                  onValueChange={(value) => setMemberForm({ ...memberForm, status: value as "Active" | "Inactive" })}
                >
                  <SelectTrigger id="edit-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-joinDate">Join Date</Label>
                <Input
                  id="edit-joinDate"
                  type="date"
                  value={memberForm.joinDate}
                  onChange={(e) => setMemberForm({ ...memberForm, joinDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-renewal">Next Renewal</Label>
                <Input
                  id="edit-renewal"
                  type="date"
                  value={memberForm.nextRenewal}
                  onChange={(e) => setMemberForm({ ...memberForm, nextRenewal: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditMemberOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditMember}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteMemberOpen} onOpenChange={setIsDeleteMemberOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete {selectedMember?.name}'s profile. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteMember}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={isEditTypeOpen} onOpenChange={setIsEditTypeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Membership Type</DialogTitle>
            <DialogDescription>Update membership type details and pricing.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-type-name">Name</Label>
              <Input
                id="edit-type-name"
                value={typeForm.name}
                onChange={(e) => setTypeForm({ ...typeForm, name: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-type-price">Price ($)</Label>
                <Input
                  id="edit-type-price"
                  type="number"
                  step="0.01"
                  value={typeForm.price}
                  onChange={(e) => setTypeForm({ ...typeForm, price: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-type-duration">Duration (months)</Label>
                <Input
                  id="edit-type-duration"
                  type="number"
                  value={typeForm.duration}
                  onChange={(e) => setTypeForm({ ...typeForm, duration: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-type-description">Description</Label>
              <Input
                id="edit-type-description"
                value={typeForm.description}
                onChange={(e) => setTypeForm({ ...typeForm, description: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditTypeOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditType}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteTypeOpen} onOpenChange={setIsDeleteTypeOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the {selectedType?.name} membership type. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteType}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
