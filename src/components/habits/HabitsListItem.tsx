import { Edit2, Trash2 } from "lucide-react";
import type { Habit } from "@/utils/types";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
import * as completionService from "@/services/completion";
import { useQuery } from "@tanstack/react-query";

interface HabitsListItemProps {
  habit: Habit;
  onEdit: (habit: Habit) => void;
  onDelete: (habit: Habit) => void;
}

const HabitsListItem = ({ habit, onEdit, onDelete }: HabitsListItemProps) => {
  const navigate = useNavigate();
  const month = new Date();
  const year = month.getFullYear();
  const monthNumber = month.getMonth() + 1;
  const pad = (n: number) => n.toString().padStart(2, "0");
  const startDate = `${year}-${pad(monthNumber)}-01`;
  const lastDay = new Date(year, monthNumber, 0).getDate();
  const endDate = `${year}-${pad(monthNumber)}-${pad(lastDay)}`;

  const { data: completions } = useQuery({
    queryKey: ["completions", habit._id, startDate, endDate],
    queryFn: () => completionService.getCompletions(habit._id!, startDate, endDate),
  });

  return (
    <div>
      <div
        className="rounded-xl p-6 border hover:shadow-lg transition cursor-pointer mb-4"
        onClick={() => navigate(`/calendar/${habit._id}`)}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-4 h-4 rounded-full`} style={{ backgroundColor: habit.color }}></div>
            <h3 className={`font-semibold`}>{habit.name}</h3>
          </div>
          <div className="flex space-x-1">
            <Button
              variant="ghost"
              onClick={e => {
                e.stopPropagation();
                onEdit(habit);
              }}
            >
              <Edit2 />
            </Button>
            <Button
              variant="ghost"
              onClick={e => {
                e.stopPropagation();
                onDelete(habit);
              }}
            >
              <Trash2 color="red" />
            </Button>
          </div>
        </div>
        <div className={`flex items-center justify-between pt-4 border-t`}>
          <span className={`text-sm`}>This month</span>
          <span className={`font-bold`}>{completions?.length || 0} days</span>
        </div>
      </div>
    </div>
  );
};

export default HabitsListItem;
