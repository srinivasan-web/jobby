// src/components/Header/index.js
import {Component} from 'react'
import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class Header extends Component {
  onClickLogout = () => {
    Cookies.remove('jwt_token') // Remove authentication token
    const {history} = this.props
    history.replace('/login') // Navigate to Login page
  }

  render() {
    return (
      <nav className="header-container">
        <Link to="/" className="logo-link">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="logo"
          />
        </Link>
        <div className="nav-items">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/jobs" className="nav-link">
            Jobs
          </Link>
        </div>
        <button
          type="button"
          className="logout-button"
          onClick={this.onClickLogout}
        >
          Logout
        </button>
      </nav>
    )
  }
}

export default withRouter(Header)
