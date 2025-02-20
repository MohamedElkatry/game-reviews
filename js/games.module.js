import { Details } from "./details.module.js";
import { Ui } from "./ui.module.js";

export class Games {
  constructor() {
    
    this.apiKey = '3d3c817d8fmshb9d719f436934e6p1a1fe9jsnbddec16b211b';
    this.apiHost = 'free-to-play-games-database.p.rapidapi.com';

    
    this.getGames("mmorpg");

    
    document.querySelectorAll(".menu a").forEach((link) => {
      link.addEventListener("click", (e) => {
        document.querySelector(".menu .active").classList.remove("active");
        e.target.classList.add("active");
        this.getGames(e.target.dataset.category);
      });
    });

    this.ui = new Ui();
  }

  async getGames(category) {
    const loading = document.querySelector(".loading");
    loading.classList.remove("d-none");

    
    const options = {
      method: 'GET',
      headers: {
        'x-rapidapi-key': this.apiKey,
        'x-rapidapi-host': this.apiHost,
      },
    };

   
    try {
      const api = await fetch(
        `https://${this.apiHost}/api/games?category=${category}`,
        options
      );
      const response = await api.json();

     
      this.ui.displayDataGame(response);
      this.startEvent();
    } catch (error) {
      console.error('Failed to fetch games:', error);
    } finally {
      loading.classList.add("d-none");
    }
  }

  startEvent() {
   
    document.querySelectorAll(".card").forEach((item) => {
      item.addEventListener("click", () => {
        const id = item.dataset.id;
        this.showDetails(id);
      });
    });
  }

  showDetails(idGame) {
    
    const details = new Details(idGame);
    document.querySelector(".games").classList.add("d-none");
    document.querySelector(".details").classList.remove("d-none");
  }
}
