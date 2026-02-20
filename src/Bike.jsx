import React from "react";

function Bike() {
  const bikes = [
    {
      name: "TVS",
      color: "red",
      img: "https://images.pexels.com/photos/34170550/pexels-photo-34170550.jpeg",
    },
    {
      name: "Excel",
      color: "blue",
      img: "https://images.pexels.com/photos/114675/pexels-photo-114675.jpeg",
    },
    {
      name: "Honda",
      color: "black",
      img: "https://images.pexels.com/photos/5027484/pexels-photo-5027484.jpeg",
    },
  ];

  return (
    <>
      {bikes.map((bike, index) => (
        <div key={index}>
          <h3>{bike.name}</h3>
          <p>Color: {bike.color}</p>
          <img src={bike.img} alt={bike.name} width="200" />
        </div>
      ))}
    </>
  );
}

export default Bike;
