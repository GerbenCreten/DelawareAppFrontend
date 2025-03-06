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
    const Administrators = [
        { id: 1, name: "John Doe" },
        { id: 2, name: "Jane Smith" },
    ];

    const Supervisors = [
        { id: 1, name: "Alice Johnson" },
        { id: 2, name: "Bob Brown" },
    ];

    const Technicians = [
        { id: 1, name: "Charlie Davis" },
        { id: 2, name: "Dana White" },
    ];

    const Managers = [
        { id: 1, name: "Eve Black" },
        { id: 2, name: "Frank Green" },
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