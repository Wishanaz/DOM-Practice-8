const main = document.querySelector("main");

const users = [
  {
    fullname: "Ayesha Khan",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    profession: "UI Designer",
    description: "Designs clean and balanced interfaces with a focus on simplicity and user comfort."
  },
  {
    fullname: "Arjun Mehta",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    profession: "Frontend Developer",
    description: "Writes scalable components and enjoys turning design ideas into smooth interactions."
  },
  {
    fullname: "Sara Malik",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    profession: "Graphic Artist",
    description: "Loves creating visual stories with color-heavy compositions and expressive shapes."
  },
  {
    fullname: "Daniel Cooper",
    img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    profession: "Product Manager",
    description: "Keeps teams aligned and builds features that solve real user problems."
  },
  {
    fullname: "Hania Sohail",
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    profession: "Motion Designer",
    description: "Adds life to interfaces through subtle motion and smooth transitions."
  },
  {
    fullname: "Rehan Siddiqui",
    img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36",
    profession: "Backend Developer",
    description: "Works on APIs, databases and performance to keep systems fast and stable."
  },
  {
    fullname: "Mia Thompson",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    profession: "Creative Strategist",
    description: "Builds concepts that connect design, storytelling and user experience."
  },
  {
    fullname: "Omar Farooq",
    img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    profession: "3D Artist",
    description: "Creates high-detail 3D scenes and models for visuals and product concepts."
  },
  {
    fullname: "Lily Morgan",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    profession: "Brand Designer",
    description: "Shapes identities with bold typography and clear visual direction."
  },
  {
    fullname: "Zayan Ahmed",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    profession: "Full Stack Developer",
    description: "Enjoys building complete systems end-to-end with clean code and modern tools."
  }
];


// create container
const allUser = document.createElement("div");
allUser.className = "allUser";
main.appendChild(allUser);


users.forEach(user => {

  const card = document.createElement("div");
  card.className = "card";

  const img = document.createElement("img");
  img.src = user.img;

  const name = document.createElement("h3");
  name.textContent = user.fullname;

  const profession = document.createElement("h4");
  profession.textContent = user.profession;

  const desc = document.createElement("p");
  desc.textContent = user.description;

  // append inside card
  card.appendChild(img);
  card.appendChild(name);
  card.appendChild(profession);
  card.appendChild(desc);

  // add card to container
  allUser.appendChild(card);
});



