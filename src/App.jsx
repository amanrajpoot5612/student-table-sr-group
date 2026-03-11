import { useEffect, useMemo, useState } from "react";
import { Box, Button, Card, CardContent, Container, Grid, CircularProgress, Stack, TextField, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import PeopleIcon from "@mui/icons-material/People";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import StarIcon from "@mui/icons-material/Star";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

import Navbar from "./components/Navbar";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const STORAGE_KEY = "students_table_data";

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (stored) {
      try {
        setStudents(JSON.parse(stored));
      } catch (error) {
        console.warn("Failed to parse stored students", error);
      }
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setStudents([
        { id: 1, name: "Rahul Sharma", email: "rahul@test.com", age: 21 },
        { id: 2, name: "Priya Verma", email: "priya@test.com", age: 22 }
      ]);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    }
  }, [students, loading]);

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return students;
    return students.filter((s) =>
      [s.name, s.email, String(s.age)]
        .some((field) => field.toLowerCase().includes(q))
    );
  }, [search, students]);

  const paginatedStudents = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredStudents.slice(start, start + rowsPerPage);
  }, [filteredStudents, page, rowsPerPage]);

  const openForm = (student = null) => {
    setEditingStudent(student);
    setDrawerOpen(true);
  };

  const closeForm = () => {
    setEditingStudent(null);
    setDrawerOpen(false);
  };

  const addStudent = (student) => {
    setStudents((prev) => [...prev, { ...student, id: Date.now() }]);
  };

  const updateStudent = (student) => {
    setStudents((prev) => prev.map((s) => (s.id === student.id ? student : s)));
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents((prev) => prev.filter((s) => s.id !== id));
    }
  };

  return (
    <>
      <Navbar />

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
        <Box
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 3,
            bgcolor: "background.paper",
            boxShadow: 1,
            mb: 4,
          }}
        >
          <Stack spacing={1} maxWidth={720}>
            <Typography variant="overline" sx={{ letterSpacing: 1.5, fontWeight: 700, color: "text.secondary" }}>
              ADMINISTRATION
            </Typography>
            <Typography variant="h3" component="h1" fontWeight={700}>
              Student Management
            </Typography>
            <Typography color="text.secondary" maxWidth={660}>
              Manage student records, track enrollment data, and export reports for Westfield Academy.
            </Typography>
          </Stack>
        </Box>

        <Grid container spacing={2} mb={4}>
          {[
            {
              label: "Total Students",
              value: students.length,
              icon: <PeopleIcon fontSize="large" color="primary" />,
            },
            {
              label: "Average Age",
              value: students.length ? Math.round((students.reduce((sum, s) => sum + s.age, 0) / students.length) * 10) / 10 : "—",
              icon: <TrendingUpIcon fontSize="large" color="success" />,
              suffix: "yrs",
            },
            {
              label: "Youngest",
              value: students.length ? Math.min(...students.map((s) => s.age)) : "—",
              icon: <StarIcon fontSize="large" color="warning" />,
              suffix: "yrs",
            },
            {
              label: "Oldest",
              value: students.length ? Math.max(...students.map((s) => s.age)) : "—",
              icon: <EmojiEventsIcon fontSize="large" color="error" />,
              suffix: "yrs",
            },
          ].map((item) => (
            <Grid key={item.label} item xs={12} sm={6} md={3}>
              <Card variant="outlined" sx={{ borderRadius: 3, height: "100%", bgcolor: "background.paper", boxShadow: 0 }}>
                <CardContent>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    {item.icon}
                    <Box>
                      <Typography variant="h5" fontWeight={700}>
                        {item.value}{item.suffix ? ` ${item.suffix}` : ""}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.label}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "stretch", sm: "center" }}
          justifyContent="space-between"
          gap={2}
          sx={{ mb: 3 }}
        >
          <TextField
            fullWidth
            placeholder="Search by name, email or age"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            size="small"
          />

          <Typography color="text.secondary" variant="body2" sx={{ minWidth: 110, textAlign: { xs: "left", sm: "center" } }}>
            {filteredStudents.length} student{filteredStudents.length === 1 ? "" : "s"} found
          </Typography>

          <Button
            startIcon={<AddIcon />}
            variant="contained"
            size="large"
            onClick={() => openForm(null)}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            Add student
          </Button>
        </Stack>

        {loading ? (
          <Box display="flex" justifyContent="center" py={8}>
            <CircularProgress />
          </Box>
        ) : (
          <StudentTable
            students={paginatedStudents}
            totalCount={filteredStudents.length}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={(event, newPage) => setPage(newPage)}
            onRowsPerPageChange={(event) => {
              setRowsPerPage(parseInt(event.target.value, 10));
              setPage(0);
            }}
            onEdit={openForm}
            onDelete={deleteStudent}
          />
        )}

        <StudentForm
          open={drawerOpen}
          onClose={closeForm}
          initialStudent={editingStudent}
          onSubmit={(student) => {
            if (editingStudent) updateStudent(student);
            else addStudent(student);
            closeForm();
          }}
        />
      </Container>
    </>
  );
}

export default App;
