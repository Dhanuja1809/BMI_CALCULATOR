import React from "react";

function Truck() {
  const trucks = [
    {
      name: "trucks1",
      color: "red",
      img: "https://images.pexels.com/photos/9529407/pexels-photo-9529407.jpeg",
    },
    {
      name: "trucks2",
      color: "blue",
      img: "https://images.pexels.com/photos/33365821/pexels-photo-33365821.jpeg",
    },
    {
      name: "trucks3",
      color: "black",
      img: "https://images.pexels.com/photos/1186477/pexels-photo-1186477.jpeg",
    },
  ];

  return (
    <>
      {trucks.map((truck, index) => (
        <div key={index}>
          <h3>{truck.name}</h3>
          <p>Color: {truck.color}</p>
          <img src={truck.img} alt={truck.name} width="200" />
        </div>
      ))}
    </>
  );
}

export default Truck;
