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
import { Trash2 } from "lucide-react"


const AdminPanel = () => {
    const users = [
        {id:1, name: "Joe shmoe", role: "Admin"},
        {id:2, name: "Jane doe", role: "Supervisor"},
        {id:3, name: "John smith", role: "Technician"},
        {id:4, name: "Mary jane", role: "Manager"},
        {id:5, name: "Robert Johnson", role: "Admin"},
        {id:6, name: "Sarah Williams", role: "Supervisor"},
        {id:7, name: "Michael Brown", role: "Technician"},
        {id:8, name: "Emily Davis", role: "Manager"},
        {id:9, name: "William Miller", role: "Admin"},
        {id:10, name: "Olivia Wilson", role: "Supervisor"},
    ]

    const Administrators = [
        { id: 1, name: "John Doe" },
        { id: 2, name: "Jane Smith" },
        { id: 3, name: "Robert Johnson" },
        { id: 4, name: "William Miller" },
        { id: 5, name: "Emma Thompson" },
        { id: 6, name: "James Wilson" },
        { id: 7, name: "Patricia Harris" },
    ];

    const Supervisors = [
        { id: 1, name: "Alice Johnson" },
        { id: 2, name: "Bob Brown" },
        { id: 3, name: "Sarah Williams" },
        { id: 4, name: "Olivia Wilson" },
        { id: 5, name: "Daniel Martinez" },
        { id: 6, name: "Sophia Anderson" },
        { id: 7, name: "Matthew Taylor" },
        { id: 8, name: "Ava Thomas" },
    ];

    const Technicians = [
        { id: 1, name: "Charlie Davis" },
        { id: 2, name: "Dana White" },
        { id: 3, name: "Michael Brown" },
        { id: 4, name: "David Garcia" },
        { id: 5, name: "Ryan Lewis" },
        { id: 6, name: "Jennifer Lee" },
        { id: 7, name: "Kevin Moore" },
        { id: 8, name: "Jessica Clark" },
        { id: 9, name: "Brian Turner" },
    ];

    const Managers = [
        { id: 1, name: "Eve Black" },
        { id: 2, name: "Frank Green" },
        { id: 3, name: "Emily Davis" },
        { id: 4, name: "Christopher Rodriguez" },
        { id: 5, name: "Amanda Martin" },
        { id: 6, name: "Thomas Jackson" },
    ];
    const handleDelete = (id) => {
        console.log(`Delete user with id ${id}`);
    };
    return (
        <Card className="container mx-auto py-6 shadow-md mt-4">
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Administrators</TableHead>
                            <TableHead>Supervisors</TableHead>
                            <TableHead>Technicians</TableHead>
                            <TableHead>Managers</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {[...Array(Math.max(
                            Administrators.length,
                            Supervisors.length,
                            Technicians.length,
                            Managers.length
                        ))].map((_, index) => (
                            <TableRow key={index}>
                                <TableCell>{Administrators[index]?.name} 
                                    <Button variant="ghost" onClick={() => handleDelete(Administrators[index].id)}><Trash2 /></Button>
                                </TableCell>
                                <TableCell>{Supervisors[index]?.name}
                                    <Button variant="ghost" onClick={() => handleDelete(Supervisors[index].id)}><Trash2 /></Button>
                                </TableCell>
                                <TableCell>{Technicians[index]?.name}
                                    <Button variant="ghost" onClick={() => handleDelete(Technicians[index].id)}><Trash2 /></Button>
                                </TableCell>
                                <TableCell>{Managers[index]?.name}
                                <Button variant="ghost" onClick={() => handleDelete(Managers[index].id)}><Trash2 /></Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}

export default AdminPanel;