import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useEffect, type Dispatch, type SetStateAction } from "react";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import { BlockPicker } from "react-color";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import * as habitService from "@/services/habit";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Habit } from "@/utils/types";

interface EditHabitDialogProps {
  habit: Habit;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

interface IformInput {
  name: string;
  color: string;
}

const EditHabitDialog = ({ habit, open, setOpen }: EditHabitDialogProps) => {
  const queryClient = useQueryClient();
  const { register, handleSubmit, control, reset } = useForm<IformInput>({
    defaultValues: {
      name: habit.name,
      color: habit.color,
    },
  });
  const mutation = useMutation({
    mutationFn: habitService.editHabit,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] });
    },
  });

  const onSubmit: SubmitHandler<IformInput> = async data => {
    mutation.mutate({
      id: habit._id,
      name: data.name,
      color: data.color,
    });
    setOpen(false);
  };

  useEffect(() => {
    reset({
      name: habit.name,
      color: habit.color,
    });
  }, [habit, reset]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Habit</DialogTitle>
        </DialogHeader>
        <form key={habit._id} onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Habit Name</Label>
              <Input id="name" type="text" placeholder="Workout" required {...register("name")} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="color">Color</Label>
              <Controller
                name="color"
                control={control}
                render={({ field }) => (
                  <div className="w-full">
                    <BlockPicker
                      color={field.value}
                      onChangeComplete={color => field.onChange(color.hex)}
                      triangle="hide"
                      width="100%"
                    />
                  </div>
                )}
              />
            </div>
          </div>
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
              <Button type="submit" className="flex-1 my-2 ml-1">
                Edit Habit
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditHabitDialog;
