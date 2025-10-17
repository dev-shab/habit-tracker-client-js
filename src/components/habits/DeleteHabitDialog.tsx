import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Dispatch, SetStateAction } from "react";
import * as habitService from "@/services/habit";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Habit } from "@/utils/types";

interface DeleteHabitDialogProps {
  habit: Habit;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

const DeleteHabitDialog = ({ habit, open, setOpen }: DeleteHabitDialogProps) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: habitService.deleteHabit,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] });
    },
  });

  const handleDeleteHabit = async () => {
    mutation.mutate({
      id: habit._id,
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Habit</DialogTitle>
          <DialogDescription>Are you sure you want to delete {habit.name} habit?</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <div className="flex w-full">
            <Button
              type="button"
              variant="secondary"
              className="flex-1 my-2 mr-1"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="destructive"
              className="flex-1 my-2 ml-1"
              onClick={() => handleDeleteHabit()}
            >
              Delete Habit
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteHabitDialog;
