import { Edit2, Trash2 } from "lucide-react";
import type { Habit } from "@/utils/types";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";

interface HabitsListItemProps {
  habit: Habit;
  onEdit: (habit: Habit) => void;
  onDelete: (habit: Habit) => void;
}

const HabitsListItem = ({ habit, onEdit, onDelete }: HabitsListItemProps) => {
  const navigate = useNavigate();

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
          <span className={`font-bold`}>8 days</span>
        </div>
      </div>
    </div>
  );
};

export default HabitsListItem;
