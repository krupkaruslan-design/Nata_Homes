const objectFiles = ["object-001", "object-002"];

const grid = document.getElementById("grid");
const typeFilter = document.getElementById("typeFilter");
const roomsFilter = document.getElementById("roomsFilter");
const districtFilter = document.getElementById("districtFilter");
const resetBtn = document.getElementById("resetBtn");

let objects = [];

async function loadObjects(){
  const loaded = await Promise.all(
    objectFiles.map(id => fetch(`objects/${id}.json`).then(r => r.json()))
  );
  objects = loaded.filter(item => item.status !== "Скрыть");
  render();
}

function render(){
  const type = typeFilter.value;
  const rooms = roomsFilter.value;
  const district = districtFilter.value;

  const filtered = objects.filter(obj =>
    (!type || obj.housingType === type) &&
    (!rooms || obj.rooms === rooms) &&
    (!district || obj.district === district)
  );

  if(!filtered.length){
    grid.innerHTML = '<div class="empty">Объекты не найдены</div>';
    return;
  }

  grid.innerHTML = filtered.map(obj => `
    <a class="card" href="object.html?id=${obj.id}">
      <div class="card-photo" style="background-image:url('${obj.photos[0]}')">
        <div class="photo-count">1/${obj.photos.length}</div>
      </div>
      <div class="card-body">
        <h2 class="card-title">${obj.title}</h2>
        <p class="card-place">${obj.district}, Alanya</p>
        <div class="card-meta">
          <div class="meta">${obj.rooms}</div>
          <div class="meta">${obj.area}</div>
          <div class="meta">${obj.floor} этаж</div>
        </div>
      </div>
    </a>
  `).join("");
}

[typeFilter, roomsFilter, districtFilter].forEach(el => el.addEventListener("change", render));
resetBtn.addEventListener("click", () => {
  typeFilter.value = "";
  roomsFilter.value = "";
  districtFilter.value = "";
  render();
});

loadObjects();
