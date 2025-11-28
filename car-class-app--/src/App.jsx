import React, { useState } from "react";
import {
  Container,
  Card,
  CardContent,
  CardHeader,
  Grid,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Button,
  Snackbar,
  Alert,
  Divider,
  Typography,
  CardActions,
  Chip,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { LocalizationProvider, DatePicker, TimePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

export default function App() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    doctor: "",
    department: "",
    date: null,
    time: null,
    visitType: "New",
    notes: "",
    consent: false,
  });
  const [snackbar, setSnackbar] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState({ open: false, index: null });

  const doctors = [
    { name: "Dr. Rao – Cardiology", dept: "Cardiology" },
    { name: "Dr. Meera – Dermatology", dept: "Dermatology" },
    { name: "Dr. Arjun – Pediatrics", dept: "Pediatrics" },
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !/^\d{10}$/.test(form.phone) || !form.doctor || !form.department || !form.date || !form.time || !form.consent)
      return;

    const newAppointment = {
      ...form,
      id: Date.now(),
      status: "Booked",
    };

    setAppointments([...appointments, newAppointment]);
    setForm({
      name: "",
      phone: "",
      email: "",
      doctor: "",
      department: "",
      date: null,
      time: null,
      visitType: "New",
      notes: "",
      consent: false,
    });
    setSnackbar(true);
  };

  const handleReset = () => {
    setForm({
      name: "",
      phone: "",
      email: "",
      doctor: "",
      department: "",
      date: null,
      time: null,
      visitType: "New",
      notes: "",
      consent: false,
    });
  };

  const handleDelete = (index) => {
    const updated = [...appointments];
    updated.splice(index, 1);
    setAppointments(updated);
    setConfirmDialog({ open: false, index: null });
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Container sx={{ py: 4 }}>
        <Card sx={{ p: 2 }}>
          <CardHeader title="Book Appointment" />
          <CardContent component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Patient Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Phone Number"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  fullWidth
                  helperText={!/^\d{10}$/.test(form.phone) && form.phone ? "Enter valid 10-digit number" : ""}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>Doctor</InputLabel>
                  <Select
                    name="doctor"
                    value={form.doctor}
                    label="Doctor"
                    onChange={handleChange}
                  >
                    {doctors.map((d, i) => (
                      <MenuItem key={i} value={d.name}>
                        {d.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>Department</InputLabel>
                  <Select
                    name="department"
                    value={form.department}
                    label="Department"
                    onChange={handleChange}
                  >
                    {["Cardiology", "Dermatology", "Pediatrics", "General Medicine"].map((dept, i) => (
                      <MenuItem key={i} value={dept}>
                        {dept}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={3}>
                <DatePicker
                  label="Appointment Date"
                  value={form.date}
                  onChange={(newDate) => setForm({ ...form, date: newDate })}
                  disablePast
                  required
                  sx={{ width: "100%" }}
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TimePicker
                  label="Appointment Time"
                  value={form.time}
                  onChange={(newTime) => setForm({ ...form, time: newTime })}
                  minTime={dayjs().hour(9).minute(0)}
                  maxTime={dayjs().hour(17).minute(0)}
                  sx={{ width: "100%" }}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl>
                  <RadioGroup
                    row
                    name="visitType"
                    value={form.visitType}
                    onChange={handleChange}
                  >
                    <FormControlLabel value="New" control={<Radio />} label="New" />
                    <FormControlLabel value="Follow-up" control={<Radio />} label="Follow-up" />
                  </RadioGroup>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Symptoms / Notes"
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  fullWidth
                  multiline
                  rows={3}
                  inputProps={{ maxLength: 200 }}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Checkbox
                      name="consent"
                      checked={form.consent}
                      onChange={handleChange}
                    />
                  }
                  label="I agree to clinic policies"
                />
              </Grid>
              <Grid item xs={12} display="flex" gap={2}>
                <Button type="submit" variant="contained" disabled={!form.name || !/^\d{10}$/.test(form.phone) || !form.doctor || !form.department || !form.date || !form.time || !form.consent}>
                  Submit
                </Button>
                <Button variant="outlined" onClick={handleReset}>Reset</Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        <Divider sx={{ my: 3 }} />

        <Grid container spacing={2}>
          {appointments.length === 0 ? (
            <Typography variant="body1" sx={{ m: 2 }}>
              No appointments booked yet.
            </Typography>
          ) : (
            appointments.map((appt, index) => (
              <Grid item xs={12} sm={6} md={4} key={appt.id}>
                <Card>
                  <CardHeader
                    avatar={<Avatar>{appt.department[0]}</Avatar>}
                    title={appt.doctor}
                    subheader={appt.department}
                  />
                  <CardContent>
                    <Typography variant="body2">
                      Date: {appt.date?.format("DD MMM YYYY")}
                    </Typography>
                    <Typography variant="body2">
                      Time: {appt.time?.format("hh:mm A")}
                    </Typography>
                    <Typography variant="body2">
                      Patient: {appt.name} ({appt.phone})
                    </Typography>
                    <Chip label={appt.visitType} sx={{ mt: 1, mr: 1 }} />
                    <Chip label={appt.status} color="success" sx={{ mt: 1 }} />
                  </CardContent>
                  <CardActions>
                    <Button color="error" size="small" onClick={() => setConfirmDialog({ open: true, index })}>
                      Cancel
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))
          )}
        </Grid>

        <Dialog
          open={confirmDialog.open}
          onClose={() => setConfirmDialog({ open: false, index: null })}
        >
          <DialogTitle>Cancel Appointment</DialogTitle>
          <DialogContent>
            <Typography>Are you sure you want to cancel this appointment?</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setConfirmDialog({ open: false, index: null })}>No</Button>
            <Button color="error" onClick={() => handleDelete(confirmDialog.index)}>Yes</Button>
          </DialogActions>
        </Dialog>

        <Snackbar open={snackbar} autoHideDuration={2000} onClose={() => setSnackbar(false)}>
          <Alert severity="success" onClose={() => setSnackbar(false)}>
            Appointment booked!
          </Alert>
        </Snackbar>
      </Container>
    </LocalizationProvider>
  );
}
