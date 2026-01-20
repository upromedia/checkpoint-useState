
import React from 'react'
import './App.css'

class App extends React.Component {
  state = {
    Person : {
      fullName:"Aria",
      bio:"Aria is a passionate developer.",
      imgSrc:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOOOp7Ae6JdqU8o-6BLyjvrep4SEd8mfKx2w&s",
      profession:"Software Engineer"
    },
    shows: false,
    timer: 0
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows
    }));
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timer: prevState.timer + 1,
      }));
    }, 1000);
  }

  
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const {Person, shows, timer} = this.state
    return (
      <div>
        <button onClick={this.toggleShow}>
           {this.state.shows ? 'Hide Profile': 'Show Profile'}
        </button>

        <p>Time since component mounted: {timer} seconds</p>

        {this.state.shows && (
          <div>
            <img src={Person.imgSrc} alt={Person.fullName} />
            <h1>{Person.fullName}</h1> 
            <p>{Person.bio}</p>
            <h3>{Person.profession}</h3>
          </div>
        )}
      </div>
    )
  }
}

export default App
