import React, { Component } from "react";
import UserForm from "./components/UserForm";
import UserDetails from "./components/UserDetails";

class App extends Component {
  state = {
    username: "",
    user: null,
    repos: [],
  };

  handleUsernameChange = (value) => {
    this.setState({ username: value });
  };

  fetchUserData = async () => {
    const { username } = this.state;
    if (!username) return;

    const userResponse = await fetch(
      `https://api.github.com/users/${username}`
    );
    const userData = await userResponse.json();

    const repoResponse = await fetch(
      `https://api.github.com/users/${username}/repos`
    );
    const repoData = await repoResponse.json();

    this.setState({
      user: userData,
      repos: repoData,
    });
  };

  resetApp = () => {
    this.setState({
      username: "",
      user: null,
      repos: [],
    });
  };

  render() {
    const { user, repos, username } = this.state;

    return (
      <div style={{ padding: "20px" }}>
        {!user && (
          <UserForm
            username={username}
            onChange={this.handleUsernameChange}
            onSubmit={this.fetchUserData}
          />
        )}

        {user && (
          <UserDetails user={user} repos={repos} onReset={this.resetApp} />
        )}
      </div>
    );
  }
}

export default App;
