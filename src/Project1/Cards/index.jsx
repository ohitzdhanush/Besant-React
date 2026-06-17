import "./index.css";

function Cards() {
  const courses = [
    {
      id: 1,
      title: "Fifa World Cup 2026",
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500",
      desc: "FIFA World Cup 2026 is the 23rd edition of the FIFA World Cup"
    },
    {
      id: 2,
      title: "Kolaiseval",
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500",
      desc: "kOLAISEVAL IS A TAMIL ACTION MOVIEE"
    },
    {
      id: 3,
      title: "SaReGaMaPa Lil Champs Season 5",
      image: "https://images.pexels.com/photos/164821/pexels-photo-164821.jpeg?auto=compress&cs=tinysrgb&w=600",
      desc: "Popular singing reality show."
    },
    {
      id: 4,
      title: "Patriot",
      image: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=500",
      desc: "Patriot is a patriotic movie about the Indian independence movement"
    }
  ];

  return (
    <div className="cards-container">
      {courses.map((item) => (
        <div className="card" key={item.id}>
          <img src={item.image} alt={item.title} />
          <h2>{item.title}</h2>
          <p>{item.desc}</p>
        </div>
      ))}
    </div>
  );
}

export default Cards;