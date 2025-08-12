import {
    CircleUserRound,
    House,
    LogOut,
    MessageCircle,
    Package,
    Settings,
    UsersRound,
} from "lucide-react";
import "./dropdown.scss";

interface DropdownProps {
    isOpen: boolean;
    setIsOpen: (p: boolean) => void;
    setPage: (p: string) => void;
}

export const Dropdown = ({ isOpen, setIsOpen, setPage }: DropdownProps) => {
    return (
        <div
            className="dropdown-overlay"
            style={{
                padding: isOpen ? "15px 0" : 0,
            }}
        >
            <div
                className="dropdown"
                style={{
                    transform: isOpen ? "translateY(0)" : "translateY(-110%)",
                }}
            >
                <div
                    className="dropdown__item"
                    onClick={() => {
                        setIsOpen(false);
                        setPage("Account");
                    }}
                >
                    <CircleUserRound />
                    Account
                </div>
                <div
                    className="dropdown__item"
                    onClick={() => {
                        setIsOpen(false);
                        setPage("Home");
                    }}
                >
                    <House />
                    Home
                </div>
                <div
                    className="dropdown__item"
                    onClick={() => {
                        setIsOpen(false);
                        setPage("Messages");
                    }}
                >
                    <MessageCircle />
                    Messages
                </div>
                <div
                    className="dropdown__item"
                    onClick={() => {
                        setIsOpen(false);
                        setPage("Friends");
                    }}
                >
                    <UsersRound />
                    Friends
                </div>
                <div
                    className="dropdown__item"
                    onClick={() => {
                        setIsOpen(false);
                        setPage("Product");
                    }}
                >
                    <Package />
                    Product
                </div>
                <div
                    className="dropdown__item"
                    onClick={() => {
                        setIsOpen(false);
                        setPage("Settings");
                    }}
                >
                    <Settings />
                    Settings
                </div>
                <div
                    className="dropdown__item"
                    onClick={() => {
                        setIsOpen(false);
                        setPage("Logout");
                    }}
                >
                    <LogOut />
                    Logout
                </div>
            </div>
        </div>
    );
};
