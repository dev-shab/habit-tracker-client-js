import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Dispatch, SetStateAction } from "react";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import { BlockPicker } from "react-color";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import * as habitService from "@/services/habit";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface CreateHabitDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

interface IformInput {
  name: string;
  color: string;
}

const CreateHabitDialog = ({ open, setOpen }: CreateHabitDialogProps) => {
  const queryClient = useQueryClient();
  const { register, handleSubmit, control, reset } = useForm<IformInput>({
    defaultValues: {
      color: "#22194D",
    },
  });
  const mutation = useMutation({
    mutationFn: habitService.createHabit,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] });
    },
  });

  const onSubmit: SubmitHandler<IformInput> = async data => {
    mutation.mutate({
      name: data.name,
      color: data.color,
    });
    reset({
      name: "",
      color: "#22194D",
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a new Habit</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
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
                Create Habit
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateHabitDialog;
