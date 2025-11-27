import React, { Component } from 'react';
import './App.css';

class App extends Component {
  state = {
    shows: true,
    elapsedSeconds: 0,
    person: {
      fullName: 'Jane Doe',
      bio: 'Ingénieure passionnée par les technologies web et la musique.',
      imgSrc: 'https://via.placeholder.com/200',
      profession: 'Développeuse Front-end',
    },
  };

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        elapsedSeconds: prevState.elapsedSeconds + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  toggleProfile = () => {
    this.setState((prevState) => ({ shows: !prevState.shows }));
  };

  renderProfile() {
    const {
      person: { fullName, bio, imgSrc, profession },
    } = this.state;

    return (
      <div className="profile-card">
        <img src={imgSrc} alt={fullName} className="profile-image" />
        <h2>{fullName}</h2>
        <p>{bio}</p>
        <p>
          <strong>Profession:</strong> {profession}
        </p>
      </div>
    );
  }

  render() {
    const { shows, elapsedSeconds } = this.state;

    return (
      <div className="App">
        <h1>Profil dynamique</h1>
        <p>Temps depuis le montage : {elapsedSeconds} seconde(s)</p>
        <button onClick={this.toggleProfile}>
          {shows ? 'Masquer le profil' : 'Afficher le profil'}
        </button>
        {shows && this.renderProfile()}
      </div>
    );
  }
}

export default App;
