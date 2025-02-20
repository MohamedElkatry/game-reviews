export class Details {
   constructor(idGame) {
     this.getGameDetails(idGame);
   }
 
   async getGameDetails(idGame) {
     const loading = document.querySelector(".loading");
     loading.classList.remove("d-none");
 
     
     const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${idGame}`;
     const options = {
       method: 'GET',
       headers: {
         'x-rapidapi-key': '3d3c817d8fmshb9d719f436934e6p1a1fe9jsnbddec16b211b',
         'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
       }
     };
 
     try {
       const api = await fetch(url, options);
       const response = await api.json(); 
       console.log(response); 
       this.displayDetails(response); 
     } catch (error) {
       console.error("Error fetching game details:", error);
     } finally {
       loading.classList.add("d-none");
     }
   }

   displayDetails(data) {
    const content = `
      <div class="row g-4">
        <div class="col-md-4">
          <img src="${data.thumbnail}" class="img-fluid rounded shadow-sm" alt="${data.title}" />
        </div>
        <div class="col-md-8">
          <div class="card bg-dark text-white border-0">
            <div class="card-body">
              <h3 class="card-title">${data.title}</h3>
              <p class="card-text">
                <strong>Category:</strong> <span class="badge bg-info">${data.genre}</span>
              </p>
              <p class="card-text">
                <strong>Platform:</strong> <span class="badge bg-info">${data.platform}</span>
              </p>
              <p class="card-text">
                <strong>Status:</strong> <span class="badge bg-info">${data.status}</span>
              </p>
              <p class="card-text">${data.description}</p>
              <a class="btn btn-outline-warning mt-3" target="_blank" href="${data.game_url}">Show Game</a>
            </div>
          </div>
        </div>
      </div>`;
    document.getElementById("detailsContent").innerHTML = content;

    document.getElementById('btnClose').addEventListener('click', () => {
      document.querySelector('.details').classList.add('d-none');
      document.querySelector('.games').classList.remove('d-none');
    });
  }
 
  
   
 }