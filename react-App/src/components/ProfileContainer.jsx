import React from "react";
import ProfileCard from "./ProfileCard";

function ProfileContainer() {
  const profiles = [
    { name: "Alex Lesman", age: 25, bio: "A software engineer who loves hiking." },
    { name: "Taylor Doose", age: 30, bio: "A designer passionate about photography." },
    { name: "Jess Mariano", age: 21, bio: "A student who enjoys reading non fiction books." }
  ];

  return (
    <div>
      <h2>User Profiles</h2>
      <div className="profile-container">
        {profiles.map((profile, index) => (
          <ProfileCard
            key={index}
            name={profile.name}
            age={profile.age}
            bio={profile.bio}
          />
        ))}
      </div>
    </div>
  );
}

export default ProfileContainer;
