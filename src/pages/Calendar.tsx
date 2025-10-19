import { useEffect, useState } from "react";
import { Calendar as CalendarUi } from "@/components/ui/calendar";
import { useParams } from "react-router";
import type { Completion, Habit } from "@/utils/types";
import { getHabit } from "@/services/habit";
import * as completionService from "@/services/completion";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const Calendar = () => {
  const [habit, setHabit] = useState<Habit | null>(null);
  const [month, setMonth] = useState<Date>(new Date());
  const { id } = useParams();
  const queryClient = useQueryClient();

  const year = month.getFullYear();
  const monthNumber = month.getMonth() + 1;
  const pad = (n: number) => n.toString().padStart(2, "0");
  const startDate = `${year}-${pad(monthNumber)}-01`;
  const lastDay = new Date(year, monthNumber, 0).getDate();
  const endDate = `${year}-${pad(monthNumber)}-${pad(lastDay)}`;

  const { data: completions } = useQuery({
    queryKey: ["completions", id, startDate, endDate],
    queryFn: () => completionService.getCompletions(id!, startDate, endDate),
  });

  const createMutation = useMutation({
    mutationFn: (date: string) => completionService.createCompletion(id!, date),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["completions", id, startDate, endDate] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (date: string) => completionService.deleteCompletion(id!, date),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["completions", id, startDate, endDate] });
    },
  });

  const handleSelectDate = async (date: Date[] | undefined) => {
    if (date && id) {
      const prevSelected = completions.map((completion: Completion) => completion.date);

      const clickedDate =
        date.find(d => {
          return d && !prevSelected.some((p: string) => p === d.toString());
        }) || prevSelected.find((p: string) => !date.some(d => d.toString() === p));

      const isCompleted = prevSelected.includes(clickedDate);

      if (!isCompleted) {
        createMutation.mutate(clickedDate.toLocaleDateString("en-CA"));
      } else {
        deleteMutation.mutate(clickedDate.split("T")[0]);
      }
    }
  };

  useEffect(() => {
    if (id) {
      const fetchHabit = async () => {
        const response = await getHabit(id);
        setHabit(response);
      };
      fetchHabit();
    }
  }, [id]);

  return (
    habit?._id && (
      <div className="m-auto items-center justify-center w-full md:w-3/4 lg:w-1/2">
        <div className="flex items-center space-x-3 my-4">
          <div className={`w-4 h-4 rounded-full`} style={{ backgroundColor: habit.color }}></div>
          <h3 className={`font-semibold text-3xl`}>{habit.name}</h3>
        </div>

        {completions && (
          <CalendarUi
            mode="multiple"
            selected={completions.map((completion: Completion) => completion.date)}
            onSelect={handleSelectDate}
            month={month}
            onMonthChange={setMonth}
            captionLayout={"dropdown"}
            className="rounded-lg border w-full"
            bgColor={habit.color}
          />
        )}
      </div>
    )
  );
};

export default Calendar;
