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
import { AlignJustify, ArrowDown, ArrowUp, Edit, Search, Trash2 } from "lucide-react"
import { Plus } from "lucide-react"
import { useState } from "react"
import { Input } from "@/components/ui/input"


const AdminPanel = () => {
    // mockdata users with multiple roles
    const users = [
        { id: 1, name: "Joe shmoe", status: true, roles: ["Admin", "Manager"] },
        { id: 2, name: "Jane doe", status: true, roles: ["Supervisor"] },
        { id: 3, name: "John smith", status: true, roles: ["Technician", "Supervisor"] },
        { id: 4, name: "Mary jane", status: true, roles: ["Manager"] },
        { id: 5, name: "Robert Johnson", status: false, roles: ["Admin", "Technician"] },
        { id: 6, name: "Sarah Williams", status: false, roles: ["Supervisor"] },
        { id: 7, name: "Michael Brown", status: true, roles: ["Technician"] },
        { id: 8, name: "Emily Davis", status: true, roles: ["Manager", "Supervisor"] },
        { id: 9, name: "William Miller", status: true, roles: ["Admin"] },
        { id: 10, name: "Olivia Wilson", status: true, roles: ["Supervisor", "Technician"] },
    ]
    const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });
    const [searchTerm, setSearchTerm] = useState("");

    const handleEdit = (id) => {
        console.log(`Delete user with id ${id}`);
    };
    
    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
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
    
    // Filter users based on search term
    const filteredUsers = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    return (
        <Card className="container mx-auto py-6 shadow-md mt-4">
            <CardContent>
                <div className="flex mb-4 items-center gap-2">
                    <Search className="h-5 w-5 text-gray-500" />
                    <Input 
                        placeholder="Search by name..." 
                        value={searchTerm} 
                        onChange={handleSearch} 
                        className="max-w-sm"
                    />
                </div>
                
                <Table className="border bg-white">
                    <TableHeader>
                        <TableRow>
                            <TableHead>
                                <button onClick={() => handleSort("name")} className="flex items-center">
                                    Name {renderSortArrow("name")}
                                </button>
                            </TableHead>
                            <TableHead>
                                <button onClick={() => handleSort("roles")} className="flex items-center">
                                    Roles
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
                        {filteredUsers.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.name}</TableCell>
                                <TableCell>
                                    <div className="flex flex-wrap gap-1">
                                        {user.roles.map((role, index) => (
                                            <span
                                                key={index}
                                                className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800"
                                            >
                                                {role}
                                            </span>
                                        ))}
                                    </div>
                                </TableCell>
                                <TableCell className={user.status ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                                    {user.status ? "Active" : "Inactive"}
                                </TableCell>
                                <TableCell>
                                    <Button variant="ghost" onClick={() => handleEdit(user.id)}>
                                        <Edit className="h-4 w-4" />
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