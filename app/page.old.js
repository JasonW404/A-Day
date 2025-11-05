'use client';

import { useState, useEffect } from 'react';
import { Plus, Calendar, Tag, Flag, CheckCircle2, Circle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';

// Helper function to get default datetime (1 hour from now)
const getDefaultDateTime = () => {
  const now = new Date();
  now.setHours(now.getHours() + 1);
  return now.toISOString().slice(0, 16);
};

export default function Home() {
  const [reminders, setReminders] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    time: getDefaultDateTime(),
    priority: 'MEDIUM',
    category: '',
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    const fetchReminders = async () => {
      try {
        const response = await fetch('/api/reminder/get');
        if (response.ok) {
          const data = await response.json();
          setReminders(Array.isArray(data) ? data : []);
        } else {
          console.error('Failed to fetch reminders');
        }
      } catch (error) {
        console.error('Error fetching reminders:', error);
      }
    };

    fetchReminders();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePriorityChange = (value) => {
    setFormData({ ...formData, priority: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.time) {
      alert('Please select a valid date and time.');
      return;
    }

    try {
      const response = await fetch('/api/reminder/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const newReminder = await response.json();
        setReminders((prev) => [...prev, newReminder]);
        setIsDialogOpen(false);
        setFormData({
          title: '',
          content: '',
          time: getDefaultDateTime(),
          priority: 'MEDIUM',
          category: ''
        });
      } else {
        alert('Failed to save reminder.');
      }
    } catch (error) {
      console.error('Error saving reminder:', error);
      alert('An unexpected error occurred.');
    }
  };

  const toggleDone = (id) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, isDone: !r.isDone } : r))
  }

  const handleOpenDialog = () => {
    setFormData({
      title: '',
      content: '',
      time: getDefaultDateTime(),
      priority: 'MEDIUM',
      category: '',
    });
    setIsDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Reminder</h1>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleOpenDialog}>
                <Plus className="mr-2 h-4 w-4" />
                Add Reminder
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add a new reminder</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleFormSubmit} className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    name="title"
                    placeholder="Enter reminder title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="content">Description</Label>
                  <Textarea
                    id="content"
                    name="content"
                    placeholder="Add more details (optional)"
                    value={formData.content}
                    onChange={handleInputChange}
                    rows={3}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="time" className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Reminder Time *
                  </Label>
                  <Input
                    id="time"
                    name="time"
                    type="datetime-local"
                    value={formData.time}
                    onChange={handleInputChange}
                    required
                    className="[&::-webkit-calendar-picker-indicator]:dark:invert"
                  />
                  <p className="text-xs text-muted-foreground">
                    When you want to be reminded
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="category">Category</Label>
                    <Input
                      id="category"
                      name="category"
                      placeholder="Work, Personal..."
                      value={formData.category}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select value={formData.priority} onValueChange={handlePriorityChange}>
                      <SelectTrigger id="priority">
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="LOW">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span>Low</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="MEDIUM">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                            <span>Medium</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="HIGH">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-red-500"></div>
                            <span>High</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <DialogFooter className="gap-2 sm:gap-0">
                  <DialogClose asChild>
                    <Button type="button" variant="secondary">
                      Cancel
                    </Button>
                  </DialogClose>
                  <Button type="submit">Save Reminder</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </header>

        <main>
          <div className="space-y-4">
            {reminders.length > 0 ? (
              reminders.map((reminder) => (
                <Card key={reminder.id}>
                  <CardContent className="p-4 flex items-start gap-4">
                    <button onClick={() => toggleDone(reminder.id)} className="mt-1">
                      {reminder.isDone ? <CheckCircle2 className="h-5 w-5 text-green-500" /> : <Circle className="h-5 w-5 text-muted-foreground" />}
                    </button>
                    <div className={`flex-grow ${reminder.isDone ? 'line-through text-muted-foreground' : ''}`}>
                      <h3 className="font-semibold">{reminder.title}</h3>
                      {reminder.content && <p className="text-sm text-muted-foreground mt-1">{reminder.content}</p>}
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(reminder.time).toLocaleString()}</span>
                        </div>
                        {reminder.category && (
                          <div className="flex items-center gap-1">
                            <Tag className="h-3 w-3" />
                            <span>{reminder.category}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Flag className="h-3 w-3" />
                          <span className={
                            reminder.priority === 'HIGH' ? 'text-red-400' :
                              reminder.priority === 'MEDIUM' ? 'text-yellow-400' :
                                'text-green-400'
                          }>
                            {reminder.priority}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No reminders yet. Ready to add one?</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
