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
import { useState, useMemo, useEffect } from "react"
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
import { getAll, post } from "../api";
import AsyncData from "@/Components/AsyncData";

const AdminPanel = () => {
    const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedRoles, setSelectedRoles] = useState({});
    const [statusFilter, setStatusFilter] = useState("all"); // "all", "active", "inactive"
    const [showAddUser, setShowAddUser] = useState(false); // Add state for AddUser visibility
    const [currentPage, setCurrentPage] = useState(1); // Add state for pagination
    const [totalPages, setTotalPages] = useState(1); // Add this line
    const [editUserId, setEditUserId] = useState(null); // Add state for edit user ID
    // const apiUrl = `users/pages/${currentPage}`;
    const apiUrl = `users/search`;
    //TODO: add get totalPages
    const filterData = {
        searchTerm: searchTerm,
        selectedRoles: selectedRoles,
        statusFilter: statusFilter
    };
    useEffect(() => {
        queryDatabase();
    
    }, []);
    const {
        data: productsData = [],
        isLoading,
        error,
        trigger: fetchProducts,
    } = useSWRMutation([apiUrl], post);
    // Add this effect to update totalPages when data is received
    useEffect(() => {
        if (productsData.totalPages) {
            setTotalPages(productsData.totalPages);
        }
    }, [productsData]);

    const data = productsData.items || [];

    const allRoles = [
        { id: 1, name: "Manager" },
        { id: 2, name: "Responsible" },
        { id: 3, name: "Technician" },
        { id: 4, name: "Admin" }
    ];
    // Initialize selected roles state
    useMemo(() => {
        const initialRoles = {};
        allRoles.forEach(role => {
            initialRoles[role.name] = false;
        });
        setSelectedRoles(initialRoles);
    }, [allRoles.length]);

    const handleRoleChange = (roleId, roleName) => {
        setSelectedRoles(prev => ({
            ...prev,
            [roleName]: !prev[roleName]
        }));
    };

    const handleStatusChange = (value) => {
        setStatusFilter(value);
    };

    const handleEdit = (id) => {
        setEditUserId(id);
        setShowAddUser(true);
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
        setEditUserId(null); // Reset edit user ID
        setShowAddUser(true);
    };

    const closeAddUser = () => {
        setShowAddUser(false);
    };

    const handleNextPage = () => {
        if (currentPage < productsData.totalPages) {
            setCurrentPage(prevPage => prevPage + 1);
        }
    };

    const handlePreviousPage = () => {
        if (currentPage > 1) {
            setCurrentPage(prevPage => prevPage - 1);
        }
    };

    // Add useEffect to call queryDatabase when currentPage changes
    useEffect(() => {
        queryDatabase();
    }, [currentPage]);

    // Count selected roles
    const selectedRoleCount = Object.values(selectedRoles).filter(Boolean).length;

    // Filter users based on search term, roles, AND status
    const filteredUsers = data.filter(user => {
        // Name filter
        const nameMatch = user.name.toLowerCase().includes(searchTerm.toLowerCase());

        // Role filter
        let roleMatch = true;
        if (selectedRoleCount > 0) {
            const requiredRoles = Object.entries(selectedRoles)
                .filter(([_, isSelected]) => isSelected)
                .map(([roleName]) => roleName);

            roleMatch = requiredRoles.includes(user.role);
        }

        // Status filter
        let statusMatch = true;
        if (statusFilter !== "all") {
            statusMatch = (statusFilter === "active") ? user.status : !user.status;
        }

        return nameMatch && roleMatch && statusMatch;
    });
    const searchItems = () => {
        setCurrentPage(1);
        queryDatabase();
    };
    const queryDatabase = () => {
        // Get selected roles list

        console.log("Querying db for page " + currentPage);
        const selectedRolesList = Object.entries(selectedRoles)
            .filter(([_, isSelected]) => isSelected)
            .map(([roleName]) => {
                const role = allRoles.find(r => r.name === roleName);
                return { id: role.id, name: roleName };
            });

        // Format filter data
        const filterData = {
            searchTerm: searchTerm,
            selectedRoles: selectedRolesList,
            page: currentPage,
        };

        if (statusFilter !== "all") {
            filterData.statusFilter = statusFilter;
        }

        console.log("Querying database with filters:", filterData);
        // Trigger SWR revalidation
        fetchProducts(filterData);
    };

    return (

        <Card className="container mx-auto py-6 shadow-md mt-4">

            {!showAddUser ? (
                <CardContent>
                    {/* Combined responsive container to keep all filters and buttons inline if possible */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                        <div className="flex items-center gap-2 flex-grow">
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
                                                    checked={selectedRoles[role.name] || false}
                                                    onCheckedChange={() => handleRoleChange(role.id, role.name)}
                                                />
                                                <Label htmlFor={`role-${i}`}>{role.name}</Label>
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
                                    <SelectItem value="active" className="text-green-600 font-medium" >Active Only</SelectItem>
                                    <SelectItem value="inactive" className="text-red-600 font-medium">Inactive Only</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="flex items-center gap-4">
                            <Button onClick={searchItems}>Query Database</Button>
                            <Button
                                onClick={addUser}
                                className="bg-green-500 text-white"
                                data-cy="add-machine-button"
                            >
                                Add User
                            </Button>
                        </div>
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
                                        <button className="flex items-center">
                                            Roles
                                        </button>
                                    </TableHead>
                                    <TableHead>
                                        <button className="flex items-center">
                                            Status
                                        </button>
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody data-cy="user-table">
                                {filteredUsers.map((user) => (
                                    <TableRow key={user.id} data-cy="user-card">
                                        <TableCell data-cy={`user-name-${user.id}`}>{user.name}</TableCell>
                                        <TableCell data-cy={`user-role-${user.id}`}>
                                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                                                {user.role}
                                            </span>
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
                                        <div className="flex justify-between items-center mt-4">
                                            <Button
                                                onClick={handlePreviousPage}
                                                disabled={currentPage === 1}
                                            >
                                                Previous
                                            </Button>
                                            <span className="text-sm text-gray-600">
                                                Page {currentPage} of {totalPages}
                                            </span>
                                            <Button
                                                onClick={handleNextPage}
                                                disabled={filteredUsers.length < 10}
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
                    <AddUser onClose={closeAddUser} userId={editUserId} />
                </CardContent>
            )}

        </Card>
    );
}

export default AdminPanel;