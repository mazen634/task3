
const style = document.createElement("style");
style.textContent = `
  * {
    box-sizing: border-box;
  }

  html, body {
    margin: 0;
    padding: 0;
    height: 100%;
    width: 100%;
    overflow: hidden; 
    background-color: #e78dfc;
    font-family: Arial, sans-serif;
  }

  #container {
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;    
  }

  h1 {
    text-align: center;
    color: #1a57f2;
    font-size: clamp(1.5rem, 3vw, 2.5rem);
    margin-bottom: 30px;
    text-transform: lowercase;
  }

  .projects-container {
    display: grid;
    grid-template-columns: repeat(6, 1fr); 
    gap: 20px;
    width: 80vw;  
    max-width: 1200px;
    justify-items: center;
    align-items: center;
    transition: transform 0.3s ease;
  }

  .card {
    background-color: white;
    width: 100%;
    aspect-ratio: 1.3 / 1;
    border-radius: 12px;
    box-shadow: 0px 4px 12px rgba(0,0,0,0.2);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .card:hover {
    transform: translateY(-5px);
    box-shadow: 0px 8px 16px rgba(0,0,0,0.3);
  }

  .card h2 {
    color: purple;
    font-size: clamp(0.8rem, 1vw, 1.2rem);
    margin: 0;
    text-transform: lowercase;
  }

  .card p {
    color: purple;
    font-size: clamp(0.7rem, 0.9vw, 1rem);
    margin-top: 8px;
    text-transform: lowercase;
  }

  @media (max-width: 1300px) {
    .projects-container { transform: scale(0.95); }
  }

  @media (max-width: 1100px) {
    .projects-container { transform: scale(0.85); }
  }

  @media (max-width: 900px) {
    .projects-container { transform: scale(0.75); }
  }

  @media (max-width: 700px) {
    .projects-container { transform: scale(0.65); }
  }

  @media (max-width: 500px) {
    .projects-container { transform: scale(0.55); }
  }

  @media (max-width: 400px) {
    .projects-container { transform: scale(0.45); }
  }
`;
document.head.appendChild(style);

const container = document.getElementById("container");

const title = document.createElement("h1");
title.textContent = "projects";
container.appendChild(title);

const grid = document.createElement("div");
grid.className = "projects-container";
container.appendChild(grid);

for (let i = 1; i <= 18; i++) {
  const card = document.createElement("div");
  card.className = "card";

  const projectTitle = document.createElement("h2");
  projectTitle.textContent = `project ${i}`;

  const author = document.createElement("p");
  author.textContent = "mazen";

  card.appendChild(projectTitle);
  card.appendChild(author);
  grid.appendChild(card);
}
