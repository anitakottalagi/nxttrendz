import {Component} from 'react'
import {Link, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class Register extends Component {
  state = {name: '', email: '', password: '', errorMsg: ''}

  onSuccessfulRegistration = () => {
    const {history} = this.props
    history.replace('/login')
  }

  onSubmitForm = async e => {
    e.preventDefault()
    const {name, email, password} = this.state

    if (!name) return this.setState({errorMsg: '*Username Required'})
    if (!email) return this.setState({errorMsg: '*Email Required'})
    if (!password) return this.setState({errorMsg: '*Password Required'})

    const url = `${process.env.REACT_APP_API_URL}/api/auth/register`
    const options = {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({full_name: name, email, password}),
    }
    const response = await fetch(url, options)
    if (response.ok) {
      this.onSuccessfulRegistration()
    } else {
      this.setState({errorMsg: '*Registration failed, please try again'})
    }
  }

  render() {
    const {name, email, password, errorMsg} = this.state
    if (Cookies.get('jwt_token') !== undefined) return <Redirect to='/' />

    return (
      <div className="auth-page-container">
        {/* Left Panel */}
        <div className="auth-left-panel">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
            alt="website logo"
            className="auth-logo"
          />
          <h1 className="auth-left-title">
            Clothes That Get <span>YOU</span> Noticed
          </h1>
        </div>

        {/* Right Panel */}
        <div className="auth-right-panel">
          <div className="auth-form-card">
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
              alt="website logo"
              className="auth-logo-mobile"
            />
            <h2 className="auth-form-title">Create Account</h2>
            <form onSubmit={this.onSubmitForm}>
              <div className="input-container">
                <label htmlFor="name" className="input-label">USERNAME</label>
                <input
                  type="text"
                  id="name"
                  className="username-input-field"
                  value={name}
                  onChange={e => this.setState({name: e.target.value})}
                  placeholder="Enter your name"
                />
              </div>
              <div className="input-container">
                <label htmlFor="email" className="input-label">EMAIL</label>
                <input
                  type="text"
                  id="email"
                  className="username-input-field"
                  value={email}
                  onChange={e => this.setState({email: e.target.value})}
                  placeholder="Enter your email"
                />
              </div>
              <div className="input-container">
                <label htmlFor="password" className="input-label">PASSWORD</label>
                <input
                  type="password"
                  id="password"
                  className="password-input-field"
                  value={password}
                  onChange={e => this.setState({password: e.target.value})}
                  placeholder="Enter your password"
                />
              </div>
              <button type="submit" className="login-button">Register</button>
              {errorMsg && <p className="error-message">{errorMsg}</p>}
            </form>
            <p className="auth-switch-text">
              Already have an account?{' '}
              <Link to="/login" className="auth-switch-link">Login</Link>
            </p>
          </div>
        </div>
      </div>
    )
  }
}

export default Register
