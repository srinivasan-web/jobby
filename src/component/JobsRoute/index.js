import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from '../Loader'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class JobsRoute extends Component {
  state = {
    profile: {},
    jobsList: [],
    profileStatus: apiStatusConstants.initial,
    jobsStatus: apiStatusConstants.initial,
    searchInput: '',
    selectedEmploymentTypes: [],
    selectedSalaryRange: '',
  }

  componentDidMount() {
    this.getProfile()
    this.getJobs()
  }

  getProfile = async () => {
    const jwtToken = Cookies.get('jwt_token')
    if (!jwtToken) {
      this.props.history.replace('/login')
      return
    }

    this.setState({profileStatus: apiStatusConstants.inProgress})
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }

    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const profileDetails = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({
        profile: profileDetails,
        profileStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({profileStatus: apiStatusConstants.failure})
    }
  }

  getJobs = async () => {
    const jwtToken = Cookies.get('jwt_token')
    if (!jwtToken) {
      this.props.history.replace('/login')
      return
    }

    this.setState({jobsStatus: apiStatusConstants.inProgress})
    const {
      selectedEmploymentTypes,
      selectedSalaryRange,
      searchInput,
    } = this.state
    const employmentTypes = selectedEmploymentTypes.join(',')

    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentTypes}&minimum_package=${selectedSalaryRange}&search=${searchInput}`
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }

    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      const jobsList = data.jobs.map(job => ({
        id: job.id,
        title: job.title,
        companyLogoUrl: job.company_logo_url,
        employmentType: job.employment_type,
        location: job.location,
        rating: job.rating,
        packagePerAnnum: job.package_per_annum,
        jobDescription: job.job_description,
      }))
      this.setState({jobsList, jobsStatus: apiStatusConstants.success})
    } else {
      this.setState({jobsStatus: apiStatusConstants.failure})
    }
  }

  onRetryProfile = () => this.getProfile()

  onRetryJobs = () => this.getJobs()

  onChangeSearch = event => this.setState({searchInput: event.target.value})

  onClickSearch = () => this.getJobs()

  onChangeEmploymentType = event => {
    const {selectedEmploymentTypes} = this.state
    const {value} = event.target
    const updatedTypes = selectedEmploymentTypes.includes(value)
      ? selectedEmploymentTypes.filter(type => type !== value)
      : [...selectedEmploymentTypes, value]

    this.setState({selectedEmploymentTypes: updatedTypes}, this.getJobs)
  }

  onChangeSalaryRange = event => {
    this.setState({selectedSalaryRange: event.target.value}, this.getJobs)
  }

  renderProfile = () => {
    const {profile} = this.state
    return (
      <div className="profile-container">
        <img
          src={profile.profileImageUrl}
          alt="profile"
          className="profile-pic"
        />
        <h1>{profile.name}</h1>
        <p>{profile.shortBio}</p>
      </div>
    )
  }

  renderProfileFailure = () => (
    <div className="failure-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-image"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot fetch your profile at the moment. Please try again.</p>
      <button type="button" onClick={this.onRetryProfile}>
        Retry
      </button>
    </div>
  )

  renderProfileSection = () => {
    const {profileStatus} = this.state
    switch (profileStatus) {
      case apiStatusConstants.inProgress:
        return (
          <div className="loader-container" data-testid="loader">
            <Loader />
          </div>
        )
      case apiStatusConstants.success:
        return this.renderProfile()
      case apiStatusConstants.failure:
        return this.renderProfileFailure()
      default:
        return null
    }
  }

  renderJobsSuccess = () => {
    const {jobsList} = this.state
    if (jobsList.length === 0) {
      return (
        <div className="no-jobs-view">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
            className="no-jobs-img"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try different filters.</p>
        </div>
      )
    }

    return (
      <ul className="jobs-list">
        {jobsList.map(job => (
          <li key={job.id} className="job-card">
            <Link to={`/jobs/${job.id}`} className="job-link">
              <img
                src={job.companyLogoUrl}
                alt="company logo"
                className="company-logo"
              />
              <div className="job-details">
                <h3>{job.title}</h3>
                <p>{job.location}</p>
                <p>{job.employmentType}</p>
                <p>{job.packagePerAnnum}</p>
                <p>{job.jobDescription}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    )
  }

  renderJobsFailure = () => (
    <div className="failure-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-image"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot fetch jobs at the moment. Please try again.</p>
      <button type="button" onClick={this.onRetryJobs}>
        Retry
      </button>
    </div>
  )

  renderJobsSection = () => {
    const {jobsStatus} = this.state
    switch (jobsStatus) {
      case apiStatusConstants.inProgress:
        return (
          <div className="loader-container" data-testid="loader">
            <Loader />
          </div>
        )
      case apiStatusConstants.success:
        return this.renderJobsSuccess()
      case apiStatusConstants.failure:
        return this.renderJobsFailure()
      default:
        return null
    }
  }

  render() {
    const {searchInput} = this.state

    return (
      <>
        <Header />
        <div className="jobs-container">
          <div className="sidebar">{this.renderProfileSection()}</div>

          <div className="main-content">
            <div className="search-bar">
              <input
                type="search"
                placeholder="Search jobs"
                value={searchInput}
                onChange={this.onChangeSearch}
              />
              <button
                type="button"
                data-testid="searchButton"
                onClick={this.onClickSearch}
              >
                🔍
              </button>
            </div>
            <h1>Type of Employment</h1>
            <label htmlFor="full-time">
              <input
                id="full-time"
                type="checkbox"
                value="FULLTIME"
                onChange={this.onChangeEmploymentType}
              />
              Full Time
            </label>
            <label htmlFor="part-time">
              <input
                id="part-time"
                type="checkbox"
                value="PARTTIME"
                onChange={this.onChangeEmploymentType}
              />
              Part Time
            </label>

            <h1>Salary Range</h1>
            <label htmlFor="ten-lpa">
              <input
                id="ten-lpa"
                type="radio"
                name="salary"
                value="1000000"
                onChange={this.onChangeSalaryRange}
              />
              10 LPA and above
            </label>

            {this.renderJobsSection()}
          </div>
        </div>
      </>
    )
  }
}

export default withRouter(JobsRoute)
