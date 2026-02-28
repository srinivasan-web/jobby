import {BrowserRouter, Switch, Route, Redirect} from 'react-router-dom'
import Login from './component/LoginForm'
import Home from './component/Home'
import Jobs from './component/JobsRoute'
import JobDetails from './component/JobDetails'
import NotFound from './component/NotFound'
import ProtectedRoute from './component/ProtectedRoute'

const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact path="/login" component={Login} />
      <ProtectedRoute exact path="/" component={Home} />
      <ProtectedRoute exact path="/jobs" component={Jobs} />
      <ProtectedRoute exact path="/jobs/:id" component={JobDetails} />
      <Route path="/bad-path" component={NotFound} />
      <Redirect to="/bad-path" />
    </Switch>
  </BrowserRouter>
)

export default App
