'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { 
  Calendar, 
  Clock, 
  Stethoscope, 
  FileText, 
  Bell, 
  LogOut, 
  Plus,
  Heart,
  Loader2
} from 'lucide-react';

export default function PatientDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    date: '',
    reason: '',
    doctorEmail: '',
    doctorName: ''
  });

  useEffect(() => {
    fetchData();
    
    // Auto-sync notifications every 10 seconds
    const interval = setInterval(async () => {
      try {
        await api.notifications.sync();
        await fetchNotifications();
      } catch (error) {
        console.error('Auto-sync error:', error);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [userData, appointmentsData, notificationsData, doctorsData] = await Promise.all([
        api.auth.me(),
        api.appointments.getAll(),
        api.notifications.get('patient'),
        api.appointments.getDoctors()
      ]);

      setUser(userData.user);
      setAppointments(appointmentsData.appointments || []);
      setNotifications(notificationsData.notifications || []);
      setDoctors(doctorsData.doctors || []);
    } catch (error: any) {
      toast.error('Failed to load data');
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  const fetchNotifications = async () => {
    try {
      const data = await api.notifications.get('patient');
      setNotifications(data.notifications || []);
    } catch (error) {
      console.error('Fetch notifications error:', error);
    }
  };

  const handleCreateAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await api.appointments.create(formData);
      toast.success('Appointment created successfully!');
      setFormData({ date: '', reason: '', doctorEmail: '', doctorName: '' });
      
      // Refresh appointments
      const appointmentsData = await api.appointments.getAll();
      setAppointments(appointmentsData.appointments || []);
    } catch (error: any) {
      toast.error(error.message || 'Failed to create appointment');
    }
  };

  const handleLogout = async () => {
    try {
      await api.auth.logout();
      router.push('/login');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: any = {
      pending: 'default',
      approved: 'default',
      rejected: 'destructive'
    };
    
    return (
      <Badge variant={variants[status] || 'default'}>
        {status.toUpperCase()}
      </Badge>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-white/20 bg-card/60 backdrop-blur-md supports-[backdrop-filter]:bg-card/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/20 p-2 backdrop-blur-sm">
                <Heart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Patient Dashboard</h1>
                <p className="text-sm text-muted-foreground">Welcome back, {user?.name}</p>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              {notifications.length > 0 && (
                <Badge variant="outline" className="gap-1.5 bg-card/50 backdrop-blur-sm border-white/20">
                  <Bell className="h-3.5 w-3.5" />
                  {notifications.length} New
                </Badge>
              )}
              <Button variant="outline" onClick={handleLogout} size="sm" className="bg-card/50 backdrop-blur-sm border-white/20">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-card/60 backdrop-blur-md border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Appointments</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{appointments.length}</div>
              <p className="text-xs text-muted-foreground">
                {appointments.filter(a => a.status === 'approved').length} approved
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card/60 backdrop-blur-md border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {appointments.filter(a => a.status === 'pending').length}
              </div>
              <p className="text-xs text-muted-foreground">Awaiting approval</p>
            </CardContent>
          </Card>
          <Card className="bg-card/60 backdrop-blur-md border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Notifications</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{notifications.length}</div>
              <p className="text-xs text-muted-foreground">Unread messages</p>
            </CardContent>
          </Card>
        </div>

        {/* Notifications */}
        {notifications.length > 0 && (
          <Card className="bg-card/60 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Recent Notifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {notifications.slice(0, 5).map((notif, idx) => (
                  <div 
                    key={idx} 
                    className="p-4 rounded-lg border border-white/20 bg-card/40 backdrop-blur-sm hover:bg-card/60 transition-colors"
                  >
                    <p className="text-sm font-medium">{notif.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(notif.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {/* Create Appointment Form */}
          <Card className="bg-card/60 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Book New Appointment
              </CardTitle>
              <CardDescription>Schedule an appointment with a doctor</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateAppointment} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="doctor">Select Doctor</Label>
                  <Select
                    value={formData.doctorEmail}
                    onValueChange={(value) => {
                      const selectedDoctor = doctors.find(d => d.email === value);
                      setFormData({ 
                        ...formData, 
                        doctorEmail: value,
                        doctorName: selectedDoctor?.name || ''
                      });
                    }}
                  >
                    <SelectTrigger id="doctor">
                      <SelectValue placeholder="Choose a doctor..." />
                    </SelectTrigger>
                    <SelectContent>
                      {doctors.map((doctor) => (
                        <SelectItem key={doctor.email} value={doctor.email}>
                          <div className="flex items-center gap-2">
                            <Stethoscope className="h-4 w-4" />
                            <span>Dr. {doctor.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Appointment Date & Time</Label>
                  <Input
                    id="date"
                    type="datetime-local"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Visit</Label>
                  <Textarea
                    id="reason"
                    placeholder="Describe your symptoms or reason for visit..."
                    rows={4}
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  <Calendar className="mr-2 h-4 w-4" />
                  Book Appointment
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Appointments List */}
          <Card className="bg-card/60 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                My Appointments
              </CardTitle>
              <CardDescription>View and track your appointments</CardDescription>
            </CardHeader>
            <CardContent>
              {appointments.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No appointments yet</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Book your first appointment to get started
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {appointments.slice(0, 5).map((appointment) => (
                    <div 
                      key={appointment._id}
                      className="p-4 rounded-lg border border-white/20 bg-card/40 backdrop-blur-sm hover:bg-card/60 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-medium flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            {new Date(appointment.date).toLocaleString()}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Dr. {appointment.doctorName || 'General Doctor'}
                          </p>
                        </div>
                        {getStatusBadge(appointment.status)}
                      </div>
                      <p className="text-sm mt-2 line-clamp-2">{appointment.reason}</p>
                    </div>
                  ))}
                  {appointments.length > 5 && (
                    <Button variant="outline" className="w-full" size="sm">
                      View All Appointments
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Full Appointments Table */}
        {appointments.length > 0 && (
          <Card className="bg-card/60 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle>All Appointments</CardTitle>
              <CardDescription>Complete list of your appointments</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Doctor</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appointments.map((appointment) => (
                    <TableRow key={appointment._id}>
                      <TableCell className="font-medium">
                        {new Date(appointment.date).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        Dr. {appointment.doctorName || 'General Doctor'}
                      </TableCell>
                      <TableCell className="max-w-md truncate">
                        {appointment.reason}
                      </TableCell>
                      <TableCell>{getStatusBadge(appointment.status)}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(appointment.createdAt).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
