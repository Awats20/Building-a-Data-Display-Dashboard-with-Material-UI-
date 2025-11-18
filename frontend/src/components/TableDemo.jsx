import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination} from "@mui/material";

export default function TableDemo(){
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setrowsPerPage] = React.useState(5);

    const row = [
        { name: "Himmel", role: "The Hero"},
        { name: "Frieren", role: "The Slayer"},
        { name: "Heiter", role:"The Priest"},
        { name: "Eisen", role: "The Warrior"},
        { name: "Fern", role: "Frieren Apprentice"},
        { name: "Stark", role: "Eisen Apprentice"}
    ];
    // This function sort the object name on row alphabetically
    const sortedName = row.sort((a,b) => a.name.localeCompare(b.name));
      
    const handleChangePage = (e, newPage) => setPage(newPage);
    const handleChangeRowsPerPage = (e) => {
        setrowsPerPage(parseInt(e.target.value, 10));
        setPage(0);
    };
    

    // this is where we created the table
    return(
        <Paper>
            <TableContainer>
                <Table>
                    {/* this is the header of our table located */}
                    <TableHead>
                        <TableRow sx={{bgcolor: "blue.main"}}>
                            <TableCell sx={{}}>Name</TableCell>
                            <TableCell>Role</TableCell>
                        </TableRow>
                    </TableHead>
                    {/* This is the body or our content of our table located */}
                    <TableBody>
                        {sortedName.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, i) => (
                            <TableRow>
                                <TableCell>{row.name}</TableCell>
                                <TableCell>{row.role}</TableCell>
                            </TableRow>
                        ))}
                        
                    </TableBody>
                </Table>
            </TableContainer>
            {/* This is where we can turn the page of our table is we customize the number of content */}
            <TablePagination
              component="div"
              count={row.length}
              page={page}
              rowsPerPage={rowsPerPage}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />

        </Paper>

    );
}