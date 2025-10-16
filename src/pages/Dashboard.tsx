import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Habit } from "@/utils/types";
import * as habitService from "@/services/habit";
import HabitsListItem from "@/components/habits/HabitsListItem";

const Dashboard = () => {
  const [habits, setHabits] = useState<Habit[]>([]);

  useEffect(() => {
    const fetchHabits = async () => {
      const response = await habitService.getHabits();
      setHabits(response.data);
    };
    fetchHabits();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">My Habits</h2>
          <p>Track your daily habits and build consistency</p>
        </div>
        <Button>
          <Plus />
          Add Habit
        </Button>
      </div>

      {habits.map(habit => {
        return <HabitsListItem habit={habit} key={habit._id} />;
      })}
    </div>
  );
};

export default Dashboard;
