import React ,{useState} from 'react';
export default function ToggleProfileCard() {
    const [showProfile, setShowProfile] = useState(false);

    return(
        <>
        <h1>9. Toggle Profile Card</h1>
        <button onClick={()=> setShowProfile(!showProfile)}>
            {showProfile ? "hide" : "show"}Profile</button>

           { showProfile && (
                <div style={{border:"1px solid black", padding:"10px", width:"200px", marginTop:"10px"}}>
                    <h3>Profile Card</h3>
                    </div>)}        </>
    )
}