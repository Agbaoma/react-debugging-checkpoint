import React, { useState, useEffect } from 'react';
import PersonCard from './PersonCard.jsx';
import UserStats from './UserStats.jsx';

export default function Dashboard() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    // Simulate fetching or updating activities after component mounts
    const newActivities = ['Logged in', 'Uploaded photo', 'Commented on post'];
    setActivities(newActivities);
  }, []);

  const user = {
    fullName: 'Jane Doe',
    age: 35,
  };

  return (
    <div className="dashboard">
      <PersonCard name={user.fullName} age={user.age} />
      <UserStats activities={activities} />
    </div>
  );
}




// import React, { useState } from 'react';
// import PersonCard from './PersonCard.jsx';
// import UserStats from './UserStats.jsx';

// export default function Dashboard() {
//   const [activities, setActivities] = useState([]); // initialize empty array

//   const user = {
//     fullName: 'Jane Doe',
//     age: 35,
//   };

//   return (
//     <div className="dashboard">
//       <PersonCard name={user.fullName} age={user.age} />
//       <UserStats activities={activities} />
//     </div>
//   );
// }
