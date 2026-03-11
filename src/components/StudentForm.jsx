import { useEffect, useState } from "react";
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";

function StudentForm({ open, onClose, initialStudent, onSubmit }) {
  const [form, setForm] = useState({ name: "", email: "", age: "" });

  useEffect(() => {
    if (initialStudent) { 
      setForm({ ...initialStudent });
    } else {
      setForm({ name: "", email: "", age: "" });
    }
  }, [initialStudent, open]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.name || !form.email || !form.age) {
      alert("All fields are mandatory");
      return false;
    }

    const emailPattern = /\S+@\S+\.\S+/;
    if (!emailPattern.test(form.email)) {
      alert("Invalid email format");
      return false;
    }

    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) return;
    onSubmit({ ...form, age: Number(form.age) });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{initialStudent ? "Edit student" : "Add student"}</DialogTitle>
      <DialogContent>
        <Box component="form" onSubmit={handleSubmit} sx={{ display: "grid", gap: 2, mt: 1 }}>
          <TextField
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            fullWidth
          />

          <TextField
            label="Age"
            name="age"
            value={form.age}
            onChange={handleChange}
            type="number"
            fullWidth
          />

          <DialogActions sx={{ px: 0, pb: 0 }}>
            <Button onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="contained">
              {initialStudent ? "Update" : "Add"}
            </Button>
          </DialogActions>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default StudentForm;
