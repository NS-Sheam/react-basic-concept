import { NavLink } from "react-router";
import CommonBtn from "../CommonBtn/CommonBtn";

const Navbar = ({ count }) => {
    const title = "Click me"
    return (
        <div className="flex justify-between items-center px-10 py-6">
            <h1>Logo</h1>
            <ul className="flex justify-between items-center gap-6">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/contact">Contact</NavLink>
            </ul>
            <CommonBtn
                title={title}
            ></CommonBtn>
        </div>
    );
};

export default Navbar;