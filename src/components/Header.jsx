import { NavLink } from "react-router-dom";

export const Header = () => {
    return (
        <nav className="navbar navbar-expand-lg bg-primary">
            <div className="container">
                <NavLink className="navbar-brand text-light" to={'/'}>Intern House</NavLink>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse ms-2" id="navbarNav">
                <ul className="navbar-nav">
                    {/* <li className="nav-item">
                        <NavLink className="nav-link text-white" to={'/jobPost/:jobId'}>Job Postings</NavLink>
                    </li> */}
                    <li className="nav-item">
                        <NavLink className="nav-link text-white" to={'/jobForm'}>Post a Job</NavLink>
                    </li>
                </ul>
                </div>
            </div>
        </nav>
    )
}