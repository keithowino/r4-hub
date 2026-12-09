import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSignOut } from "@/hooks/useSignOut";
import { displayName, getInitials } from "@/lib/utils";
import { useIdentity } from "@/platform";
import {
    UserIcon,
    SettingsIcon,
    CreditCardIcon,
    BellIcon,
    LogOutIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const listItems = [
    {
        icon: <UserIcon />,
        property: "Profile",
        // path: "/account",
        path: "/account/profile",
    },
    // {
    //     icon: <SettingsIcon />,
    //     property: "Settings",
    // },
    // {
    //     icon: <CreditCardIcon />,
    //     property: "Billing",
    // },
    // {
    //     icon: <BellIcon />,
    //     property: "Notifications",
    // },
    {
        icon: <LogOutIcon />,
        property: "Sign Out",
        onClick: "SIGN_OUT",
    },
];

const ProfileDropdown = () => {
    const { user } = useIdentity();
    const signOut = useSignOut();

    const navigate = useNavigate();

    const handleMenuItemClick = (item) => {
        if (item?.onClick === "SIGN_OUT") {
            signOut();
        } else if (item?.path) {
            navigate(item.path);
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={
                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full"
                    >
                        <Avatar>
                            {/* TODO */}
                            <AvatarImage src="" alt={displayName(user)} />
                            <AvatarFallback className="text-xs">
                                {getInitials(user)}
                            </AvatarFallback>
                        </Avatar>
                    </Button>
                }
            />
            <DropdownMenuContent
                align="center"
                className="data-open:slide-in-from-left-0 data-open:data-[side=bottom]:slide-in-from-bottom-20 data-open:data-[side=top]:slide-in-from-bottom-20 data-closed:slide-out-to-bottom-20 data-closed:slide-out-to-left-0 data-closed:zoom-out-100 w-56 duration-400 mt-7"
            >
                <DropdownMenuGroup>
                    <DropdownMenuLabel className="flex items-center gap-2">
                        <Avatar>
                            {/* TODO */}
                            <AvatarImage src="" alt={displayName(user)} />
                            <AvatarFallback className="text-xs">
                                {getInitials(user)}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-1 flex-col min-w-0">
                            <span className="text-popover-foreground truncate">
                                {displayName(user)}
                            </span>
                            <span className="text-muted-foreground text-xs truncate">
                                {user?.email}
                            </span>
                        </div>
                    </DropdownMenuLabel>{" "}
                    <DropdownMenuSeparator />
                    {listItems.map((item, index) => (
                        <DropdownMenuItem
                            key={index}
                            className="*:[svg]:text-muted-foreground"
                            onClick={() => handleMenuItemClick(item)}
                        >
                            {item.icon}
                            <span className="text-popover-foreground">
                                {item.property}
                            </span>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default ProfileDropdown;
