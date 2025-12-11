import React, { useState } from 'react';

const Search = () => {
  const data = ['Prince', 'Pramarsh', 'Mayank', 'Dheeraj'];
  const [name, setName] = useState('');
  const [final, setFinal] = useState(data);

  const handleChange = (e) => {
    const value = e.target.value;
    setName(value);

    // filter list
    const filtered = data.filter(item =>
      item.toLowerCase().includes(value.toLowerCase())
    );

    setFinal(filtered);   // update state
  };

  return (
    <div>
      <div>
        <input
          type='text'
          value={name}
          onChange={handleChange}
          placeholder="Search..."
        />
      </div>

      <div>
        { final ? final.map((item, index) => (
          <div key={index}>
            <p>{item}</p>
          </div>
        )): 'no data found'}
      </div>
    </div>
  );
};

export default Search;


// import React, { useState } from 'react';

// const Search = () => {

//   const data = [
//     { id: 1, name: "Prince", age: 22 },
//     { id: 2, name: "Pramarsh", age: 24 },
//     { id: 3, name: "Mayank", age: 23 },
//     { id: 4, name: "Dheeraj", age: 21 }
//   ];

//   const [name, setName] = useState('');
//   const [final, setFinal] = useState(data);

//   const handleChange = (e) => {
//     const value = e.target.value.toLowerCase();
//     setName(value);

//     const filtered = data.filter(item => {
//       return (
//         item.name.toLowerCase().includes(value) || 
//         String(item.age).includes(value) ||
//         String(item.id).includes(value)
//       );
//     });

//     setFinal(filtered);
//   };

//   return (
//     <div>
//       <div>
//         <input
//           type='text'
//           value={name}
//           onChange={handleChange}
//           placeholder="Search..."
//         />
//       </div>

//       <div>
//         {final.length > 0 ? (
//           final.map((item) => (
//             <div key={item.id}>
//               <p>Name: {item.name}</p>
//               <p>Age: {item.age}</p>
//               <p>ID: {item.id}</p>
//               <hr />
//             </div>
//           ))
//         ) : (
//           <p>No data found</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Search;
