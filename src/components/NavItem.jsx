import React from 'react';
import { NavLink } from 'react-router-dom';

const NavItem = ({ item }) => {
    return (
        <li className="nav-item">
            <NavLink
                to={item.route}
                className={({ isActive }) =>
                    `nav-link btn mx-1 ${isActive ? 'btn-danger' : 'btn-outline-danger'}`
                }
            >
                {item.title}
            </NavLink>
        </li>
    );
};

export default NavItem;
