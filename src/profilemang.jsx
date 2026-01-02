import React from "react";
export default function Profile(){
    const [profiles,setProfiles] = React.useState({
        name:"John Doe",
        role:"trainer",
        experience:23
    });

        const updateProfile = () => {
            setProfiles({ ...profiles,role:"senior trainer" });
        }

        return(
            <>
            <h1>17. Profile Management Using State</h1>
            
                <p>Name: {profiles.name}</p>
                <p>Role: {profiles.role}</p>
                
                <button onClick={updateProfile}>Update Profile</button>
           </>
        )
}