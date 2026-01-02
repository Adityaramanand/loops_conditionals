import React from 'react';
export default function StudentDashboard({ marks, attendance }) { 

  return ( 

    <> 
<h1>10. Student Attendance and Marks</h1>
      <h3>Student Status</h3> 

 

      { 

        marks >= 50 && attendance >= 75 

          ? <p style={{ color: "green" }}>Eligible for Exam</p> 

          : <p style={{ color: "red" }}>Not Eligible</p> 

      } 

 

      {attendance < 75 && ( 

        <p>Attendance is below minimum requirement</p> 

      )} 

    </> 

  ); 

} 