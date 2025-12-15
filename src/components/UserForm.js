import React from "react";
import PropTypes from "prop-types";

const UserForm = ({ username, onChange, onSubmit }) => {
  return (
    <div>
      <h2>GitHub korisnik</h2>
      <input
        type="text"
        value={username}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Unesi GitHub username"
      />
      <button onClick={onSubmit}>Dohvati</button>
    </div>
  );
};

UserForm.propTypes = {
  username: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

export default UserForm;