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
import { AlignJustify, ArrowDown, ArrowUp, Check, ChevronDown, Edit, Filter, Search, Trash2 } from "lucide-react"
import { Plus } from "lucide-react"
import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import AddUser from "./AddUser"
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import { getAll } from "../api";
import AsyncData from "@/Components/AsyncData";


const AdminPanel = () => {
    // mockdata users with multiple roles
    // database moet /api/users endpoint hebben dat alle users teruggeeft met data zoals dit 
    // id: 1, name: "Joe shmoe", status: true, roles: ["Admin", "Manager"]
    // {
    // "searchTerm": "eee",
    // "selectedRoles": [
    //     "Admin"
    // ],
    // "statusFilter": "active"
    // }
    // kan ook allemaal leeg zijn dus 
    // {
    //     "searchTerm": "(none)",
    //     "selectedRoles": "(none)",
    //     "statusFilter": "all"
    // }
    // voor bijde endpoints zal je iets moeten hebben voor per pagine te fetchen maar dat kan later.
 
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
    const [selectedRoles, setSelectedRoles] = useState({});
    const [statusFilter, setStatusFilter] = useState("all"); // "all", "active", "inactive"
    const [showAddUser, setShowAddUser] = useState(false); // Add state for AddUser visibility
    const [currentPage, setCurrentPage] = useState(1); // Add state for pagination
    const apiUrl = `users/page/${currentPage}`;

    const {
        data: productsData = [],
        isLoading,
        error,
      } = useSWR(apiUrl, getAll);
      
    // Extract all unique roles
    const allRoles = useMemo(() => {
        const roleSet = new Set();
        users.forEach(user => {
            user.roles.forEach(role => roleSet.add(role));
        });
        return Array.from(roleSet);
    }, [users]);

    // Initialize selected roles state
    useMemo(() => {
        const initialRoles = {};
        allRoles.forEach(role => {
            initialRoles[role] = false;
        });
        setSelectedRoles(initialRoles);
    }, [allRoles.length]);

    const handleRoleChange = (role) => {
        setSelectedRoles(prev => ({
            ...prev,
            [role]: !prev[role]
        }));
    };

    const handleStatusChange = (value) => {
        setStatusFilter(value);
    };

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
        setShowAddUser(true);
    };
    
    const closeAddUser = () => {
        setShowAddUser(false);
    };
    
    const handleNextPage = () => {
        console.log("Next page clicked" + currentPage);
        setCurrentPage(currentPage + 1);
        // Functionality will be added later
    };
    
    const handlePreviousPage = () => {
        console.log("Previous page clicked");
        // Functionality will be added later
    };
    
    // Count selected roles
    const selectedRoleCount = Object.values(selectedRoles).filter(Boolean).length;
    
    // Filter users based on search term, roles, AND status
    const filteredUsers = users.filter(user => {
        // Name filter
        const nameMatch = user.name.toLowerCase().includes(searchTerm.toLowerCase());
        
        // Role filter
        let roleMatch = true;
        if (selectedRoleCount > 0) {
            const requiredRoles = Object.entries(selectedRoles)
                .filter(([_, isSelected]) => isSelected)
                .map(([roleName]) => roleName);
            
            roleMatch = requiredRoles.every(role => 
                user.roles.includes(role)
            );
        }
        
        // Status filter
        let statusMatch = true;
        if (statusFilter !== "all") {
            statusMatch = (statusFilter === "active") ? user.status : !user.status;
        }
        
        return nameMatch && roleMatch && statusMatch;
    });
    
    const queryDatabase = () => {
        // Get selected roles list
        const selectedRolesList = Object.entries(selectedRoles)
            .filter(([_, isSelected]) => isSelected)
            .map(([roleName]) => roleName);
        
        // Format filter data
        const filterData = {
            searchTerm: searchTerm || "(none)",
            selectedRoles: selectedRolesList.length > 0 ? selectedRolesList : "(none)",
            statusFilter: statusFilter
        };
        
        console.log("Querying database with filters:", filterData);
    };
    
    return (

        <Card className="container mx-auto py-6 shadow-md mt-4">

            {!showAddUser ? (
                <CardContent>
                    <div className="flex mb-4 items-center gap-2 justify-between">
                        <div className="flex items-center gap-2">
                            <Search className="h-5 w-5 text-gray-500" />
                            <Input 
                                placeholder="Search by name..." 
                                value={searchTerm} 
                                onChange={handleSearch} 
                                className="max-w-sm"
                            />
                            {/* dropdown met checkboxes */}
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" className="ml-2">
                                        <Filter className="h-4 w-4 mr-2" />
                                        Roles
                                        {selectedRoleCount > 0 && (
                                            <span className="ml-2 rounded-full bg-primary w-5 h-5 text-xs flex items-center justify-center text-primary-foreground">
                                                {selectedRoleCount}
                                            </span>
                                        )}
                                        <ChevronDown className="h-4 w-4 ml-2" />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-56 p-3">
                                    <h3 className="font-medium mb-2">Filter by roles</h3>
                                    <div className="space-y-2">
                                        {allRoles.map((role, i) => (
                                            <div key={i} className="flex items-center space-x-2">
                                                <Checkbox 
                                                    id={`role-${i}`}
                                                    checked={selectedRoles[role] || false}
                                                    onCheckedChange={() => handleRoleChange(role)}
                                                />
                                                <Label htmlFor={`role-${i}`}>{role}</Label>
                                            </div>
                                        ))}
                                    </div>
                                </PopoverContent>
                            </Popover>
                            {/* dropdown voor status gebruiker */}
                            <Select value={statusFilter} onValueChange={handleStatusChange}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Status filter" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Statuses</SelectItem>
                                    <SelectItem value="active" className = "text-green-600 font-medium" >Active Only</SelectItem>
                                    <SelectItem value="inactive" className = "text-red-600 font-medium">Inactive Only</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <Button onClick={queryDatabase}>
                            Query Database
                        </Button>
                    </div>
                    <AsyncData loading={isLoading} error={error} >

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
                                    <div className="flex justify-center items-center gap-2">
                                        <Button 
                                            variant="outline" 
                                            onClick={handlePreviousPage} 
                                            className="rounded-full border-black"
                                        >
                                            Previous
                                        </Button>
                                        <Button 
                                            variant="outline" 
                                            onClick={addUser} 
                                            className="rounded-full border-black"
                                        >
                                            <Plus />
                                        </Button>
                                        <Button 
                                            variant="outline" 
                                            onClick={handleNextPage} 
                                            className="rounded-full border-black"
                                        >
                                            Next
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                    </AsyncData>

                </CardContent>
            ) : (
                <CardContent>
                    <AddUser onClose={closeAddUser} />
                </CardContent>
            )}

        </Card>
    );
}

export default AdminPanel;