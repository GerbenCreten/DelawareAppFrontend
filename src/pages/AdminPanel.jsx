import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlignJustify, ArrowDown, ArrowUp, Trash2 } from "lucide-react"
import { Plus } from "lucide-react"
import { useState } from "react"


const AdminPanel = () => {
    // mockdata users
    const users = [
        { id: 1, name: "Joe shmoe", status: true, role: "Admin" },
        { id: 2, name: "Jane doe", status: true, role: "Supervisor" },
        { id: 3, name: "John smith", status: true, role: "Technician" },
        { id: 4, name: "Mary jane", status: true, role: "Manager" },
        { id: 5, name: "Robert Johnson", status: false, role: "Admin" },
        { id: 6, name: "Sarah Williams", status: false, role: "Supervisor" },
        { id: 7, name: "Michael Brown", status: true, role: "Technician" },
        { id: 8, name: "Emily Davis", status: true, role: "Manager" },
        { id: 9, name: "William Miller", status: true, role: "Admin" },
        { id: 10, name: "Olivia Wilson", status: true, role: "Supervisor" },
    ]
    const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });


    const handleDelete = (id) => {
        console.log(`Delete user with id ${id}`);
    };
    const renderSortArrow = (key) => {
        if (sortConfig.key === key) {
          return sortConfig.direction === "ascending" ? (
            <ArrowUp className="inline ml-1 h-3 w-3" />
          ) : (
            <ArrowDown className="inline ml-1 h-3 w-3" />
          );
        }
        // Indien de kolom niet actief gesorteerd wordt, tonen we een grijze neerwaartse pijl.
        return <AlignJustify className="inline ml-1 h-3 w-3 text-gray-400" />;
      };
    
    const addUser = () => {
        console.log(`Added user`);
    };
    return (
        <Card className="container mx-auto py-6 shadow-md mt-4">
            <CardContent>
                <Table className="border bg-white">
                    <TableHeader>
                        <TableRow>
                            <TableHead>
                                <button onClick={() => handleSort("name")} className="flex items-center">
                                    Name {renderSortArrow("name")}
                                </button>
                            </TableHead>
                            <TableHead>
                                <button onClick={() => handleSort("Role")} className="flex items-center"></button>
              <button onClick={() => handleSort("Role")} className="flex items-center">
                Role
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("status")} className="flex items-center">
                Status
              </button>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.role}</TableCell>
              <TableCell className={user.status ? "text-green-600 font-medium" : "text-red-600 font-medium"}>{user.status ? "Active" : "Inactive"}</TableCell>
              <TableCell>
                <Button variant="ghost" onClick={() => handleDelete(user.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
          <TableRow>
            <TableCell colSpan={4} className="text-center">
              <Button 
                variant="outline" 
                onClick={() => addUser()} 
                className="mx-auto rounded-full border-black"
              >
                <Plus />
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
        </Table>
        </CardContent>
        </Card>
    );
}

export default AdminPanel;