import React  from "react";
import "./ProfileCard.css"; // optional, for individual card styling

function ProfileCard(props) {
  const { name, age, bio } = props;

  return (
    <div className="profile-card">
      <h3>Name: {name}</h3>
      <p>Age: {age}</p>
      <p>Bio: {bio}</p>
    </div>
  );
}

export default ProfileCard;
