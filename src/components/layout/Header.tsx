import { CalendarCheck, LogOut, User } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useUser } from "@/hooks/useUser";
import * as authService from "@/services/auth";

const Header = () => {
  const { setUser } = useUser();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await authService.logout();
    setUser(null);
    navigate("/login");
  };

  return (
    <div className="flex p-2 justify-between items-center w-full border-b-2">
      <Link className="flex items-center" to="/">
        <CalendarCheck className="w-6 h-6 m-2" />
        <p>Habit Tracker</p>
      </Link>
      <div className="flex justify-between items-center m-2 gap-2">
        <ModeToggle />
        <Tooltip>
          <TooltipTrigger asChild>
            <Link to="/profile">
              <Button variant="ghost" size="icon" aria-label="Submit">
                <User />
              </Button>
            </Link>
          </TooltipTrigger>
          <TooltipContent>
            <p>Profile</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Link to="/login">
              <Button variant="ghost" size="icon" aria-label="Submit" onClick={handleLogout}>
                <LogOut />
              </Button>
            </Link>
          </TooltipTrigger>
          <TooltipContent>
            <p>Logout</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
};

export default Header;
