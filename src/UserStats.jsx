import React from 'react';

export default function UserStats({ activities }) {
  if (!activities || activities.length === 0) {
    return (
      <section>
        <h2>User Stats</h2>
        <p>No recent activities.</p>
      </section>
    );
  }

  return (
    <section>
      <h2>User Stats</h2>
      <ul>
        {activities.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </section>
  );
}





// import React from 'react';

// export default function UserStats({ activities }) {
//   return (
//     <section>
//       <h2>User Stats</h2>
//       <ul>
//         {/* Bug: activities might be null */}
//         {activities.map((item, idx) => (
//           <li key={idx}>{item}</li>
//         ))}
//       </ul>
//     </section>
//   );
// }
