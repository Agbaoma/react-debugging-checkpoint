import React from 'react';

export default function PersonCard({ name, age }) {
  return (
    <section>
      <h2>Person Card</h2>
      <p>Name: {name}</p> {/* Fixed props */}
      <p>Age: {age}</p>
    </section>
  );
}




// import React from 'react';

// export default function PersonCard({ first, last, yearsOld }) {
//   return (
//     <section>
//       <h2>Person Card</h2>
//       {/* Bug: props won't match expected */}
//       <p>Name: {first} {last}</p>
//       <p>Age: {yearsOld}</p>
//     </section>
//   );
// }
