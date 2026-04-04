import {Component} from 'react'
import {Link, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class LoginForm extends Component {
  state = {email: '', password: '', errorMsg: ''}

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30, path: '/'})
    history.replace('/')
  }

  submitLoginForm = async event => {
    event.preventDefault()
    const {email, password} = this.state
    const url = `${process.env.REACT_APP_API_URL}/api/auth/login`
    const options = {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({email, password}),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.setState({errorMsg: '*Invalid Email or Password'})
    }
  }

  render() {
    const {email, password, errorMsg} = this.state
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
            <h2 className="auth-form-title">Login</h2>
            <form onSubmit={this.submitLoginForm}>
              <div className="input-container">
                <label htmlFor="email" className="input-label">EMAIL</label>
                <input
                  type="email"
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
              <button type="submit" className="login-button">Login</button>
              {errorMsg && <p className="error-message">{errorMsg}</p>}
            </form>
            <p className="auth-switch-text">
              Don't have an account?{' '}
              <Link to="/register" className="auth-switch-link">Register</Link>
            </p>
          </div>
        </div>
      </div>
    )
  }
}

export default LoginForm
