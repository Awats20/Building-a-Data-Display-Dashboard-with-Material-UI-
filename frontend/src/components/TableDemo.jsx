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
    

    /// This is where we define and render the table component. It wraps the table inside a Paper container for styling.
    return(
        <Paper>
            <TableContainer>
                <Table>
                    {/* This section defines the header of our table. It contains the column titles for our data. */}
                    <TableHead>
                        <TableRow sx={{bgcolor: "blue.main"}}>
                            <TableCell sx={{}}>Name</TableCell>
                            <TableCell>Role</TableCell>
                        </TableRow>
                    </TableHead>
                    {/* This section defines the body of our table. It displays the rows of data dynamically.*/}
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
            {/* This component handles pagination for the table. It allows the user to change pages and adjust the number of rows shown. */}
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