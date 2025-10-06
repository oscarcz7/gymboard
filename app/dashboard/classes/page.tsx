"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2 } from "lucide-react"

interface Class {
  id: number
  name: string
  trainer: string
  schedule: string
  capacity: number
  enrolled: number
  duration: string
  branchId: string
}

const branches = [
  { id: "1", name: "Downtown Branch" },
  { id: "2", name: "Uptown Branch" },
  { id: "3", name: "Westside Branch" },
]

const mockClasses: Class[] = [
  {
    id: 1,
    name: "Morning Yoga",
    trainer: "Sarah Johnson",
    schedule: "Mon, Wed, Fri - 7:00 AM",
    capacity: 20,
    enrolled: 18,
    duration: "60 min",
    branchId: "1",
  },
  {
    id: 2,
    name: "Spin Class",
    trainer: "Mike Chen",
    schedule: "Tue, Thu - 6:00 PM",
    capacity: 25,
    enrolled: 23,
    duration: "45 min",
    branchId: "1",
  },
  {
    id: 3,
    name: "HIIT Training",
    trainer: "Alex Rodriguez",
    schedule: "Mon, Wed, Fri - 6:00 PM",
    capacity: 15,
    enrolled: 12,
    duration: "45 min",
    branchId: "2",
  },
  {
    id: 4,
    name: "Pilates",
    trainer: "Emma Wilson",
    schedule: "Tue, Thu - 9:00 AM",
    capacity: 18,
    enrolled: 16,
    duration: "60 min",
    branchId: "2",
  },
  {
    id: 5,
    name: "Boxing",
    trainer: "James Taylor",
    schedule: "Wed, Sat - 5:00 PM",
    capacity: 12,
    enrolled: 11,
    duration: "60 min",
    branchId: "3",
  },
]

const trainers = ["Sarah Johnson", "Mike Chen", "Alex Rodriguez", "Emma Wilson", "James Taylor", "Lisa Anderson"]

export default function ClassesPage() {
  const [classes, setClasses] = useState<Class[]>(mockClasses)
  const [branchFilter, setBranchFilter] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingClass, setEditingClass] = useState<Class | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    trainer: "",
    schedule: "",
    capacity: "",
    enrolled: "",
    duration: "",
    branchId: "1",
  })

  const handleOpenDialog = (classToEdit?: Class) => {
    if (classToEdit) {
      setEditingClass(classToEdit)
      setFormData({
        name: classToEdit.name,
        trainer: classToEdit.trainer,
        schedule: classToEdit.schedule,
        capacity: classToEdit.capacity.toString(),
        enrolled: classToEdit.enrolled.toString(),
        duration: classToEdit.duration,
        branchId: classToEdit.branchId,
      })
    } else {
      setEditingClass(null)
      setFormData({
        name: "",
        trainer: "",
        schedule: "",
        capacity: "",
        enrolled: "0",
        duration: "",
        branchId: "1",
      })
    }
    setIsDialogOpen(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingClass) {
      setClasses(
        classes.map((c) =>
          c.id === editingClass.id
            ? {
                ...c,
                ...formData,
                capacity: Number.parseInt(formData.capacity),
                enrolled: Number.parseInt(formData.enrolled),
              }
            : c,
        ),
      )
    } else {
      const newClass: Class = {
        id: Math.max(...classes.map((c) => c.id)) + 1,
        name: formData.name,
        trainer: formData.trainer,
        schedule: formData.schedule,
        capacity: Number.parseInt(formData.capacity),
        enrolled: Number.parseInt(formData.enrolled),
        duration: formData.duration,
        branchId: formData.branchId,
      }
      setClasses([...classes, newClass])
    }

    setIsDialogOpen(false)
  }

  const handleDelete = (id: number) => {
    setClasses(classes.filter((c) => c.id !== id))
  }

  const filteredClasses = classes.filter((classItem) => {
    return branchFilter === "all" || classItem.branchId === branchFilter
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-sans font-bold tracking-tight text-balance">Trainers & Classes</h2>
          <p className="text-muted-foreground">Manage class schedules and trainer assignments.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              Add Class
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>{editingClass ? "Edit Class" : "Create New Class"}</DialogTitle>
                <DialogDescription>
                  {editingClass ? "Update the class details below." : "Fill in the details to create a new class."}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Class Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Morning Yoga"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="branch">Branch</Label>
                  <Select
                    value={formData.branchId}
                    onValueChange={(value) => setFormData({ ...formData, branchId: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a branch" />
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
                <div className="space-y-2">
                  <Label htmlFor="trainer">Trainer</Label>
                  <Select
                    value={formData.trainer}
                    onValueChange={(value) => setFormData({ ...formData, trainer: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a trainer" />
                    </SelectTrigger>
                    <SelectContent>
                      {trainers.map((trainer) => (
                        <SelectItem key={trainer} value={trainer}>
                          {trainer}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="schedule">Schedule</Label>
                  <Input
                    id="schedule"
                    value={formData.schedule}
                    onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                    placeholder="e.g., Mon, Wed, Fri - 7:00 AM"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="capacity">Capacity</Label>
                    <Input
                      id="capacity"
                      type="number"
                      value={formData.capacity}
                      onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                      placeholder="20"
                      min="1"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration</Label>
                    <Input
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      placeholder="60 min"
                      required
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">{editingClass ? "Update Class" : "Create Class"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Class Schedule</CardTitle>
            <Select value={branchFilter} onValueChange={setBranchFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by branch" />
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
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Class Name</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead>Trainer</TableHead>
                  <TableHead>Schedule</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClasses.map((classItem) => (
                  <TableRow key={classItem.id}>
                    <TableCell className="font-medium">{classItem.name}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {branches.find((b) => b.id === classItem.branchId)?.name || "Unknown"}
                    </TableCell>
                    <TableCell>{classItem.trainer}</TableCell>
                    <TableCell className="text-muted-foreground">{classItem.schedule}</TableCell>
                    <TableCell>
                      <Badge variant={classItem.enrolled >= classItem.capacity ? "destructive" : "outline"}>
                        {classItem.enrolled}/{classItem.capacity}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{classItem.duration}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(classItem)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(classItem.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
