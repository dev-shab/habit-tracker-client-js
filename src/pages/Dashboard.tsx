import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Habit } from "@/utils/types";
import * as habitService from "@/services/habit";
import HabitsListItem from "@/components/habits/HabitsListItem";
import CreateHabitDialog from "@/components/habits/CreateHabitDialog";
import { useQuery } from "@tanstack/react-query";
import EditHabitDialog from "@/components/habits/EditHabitDialog";
import DeleteHabitDialog from "@/components/habits/DeleteHabitDialog";

const Dashboard = () => {
  const { data } = useQuery({ queryKey: ["habits"], queryFn: habitService.getHabits });
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [habit, setHabit] = useState<Habit | null>(null);

  const handleEditClick = (habit: Habit) => {
    setHabit(habit);
    setEditOpen(true);
  };

  const handleDeleteClick = (habit: Habit) => {
    setHabit(habit);
    setDeleteOpen(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">My Habits</h2>
          <p>Track your daily habits and build consistency</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus />
          Add Habit
        </Button>
      </div>

      {data?.map((habit: Habit) => {
        return (
          <HabitsListItem
            habit={habit}
            key={habit._id}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        );
      })}

      <CreateHabitDialog open={createOpen} setOpen={setCreateOpen} />
      {habit && <EditHabitDialog habit={habit} open={editOpen} setOpen={setEditOpen} />}
      {habit && <DeleteHabitDialog habit={habit} open={deleteOpen} setOpen={setDeleteOpen} />}
    </div>
  );
};

export default Dashboard;
