export class Ui {
  displayDataGame(data) {
    let gamesBox = ``;
    for (let i = 0; i < data.length; i++) {
      gamesBox += `
      <div class="col">
        <div data-id="${data[i].id}" class="card h-100 bg-dark text-white border-0 shadow-sm" role="button">
          <figure class="position-relative">
            <img class="card-img-top object-fit-cover h-100 rounded-top" src="${data[i].thumbnail}" alt="${data[i].title}" />
          </figure>
          <div class="card-body">
            <figcaption>
              <div class="d-flex justify-content-between align-items-center mb-2">
                <h3 class="h6 small text-white mb-0">${data[i].title}</h3>
                <span class="badge bg-primary p-2">Free</span>
              </div>
              <p class="card-text small text-center opacity-75">
                ${data[i].short_description.split(" ", 8).join(" ")}...
              </p>
            </figcaption>
          </div>
          <footer class="card-footer small d-flex justify-content-between align-items-center bg-transparent border-top-0">
            <span class="badge bg-info">${data[i].genre}</span>
            <span class="badge bg-info">${data[i].platform}</span>
          </footer>
        </div>
      </div>`;
    }
    document.getElementById("gameData").innerHTML = gamesBox;
  }
}
