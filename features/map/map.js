import { supabase } from "../../skeleton/supabase.js"; 
navigator.geolocation.getCurrentPosition(success, error);

let markers = [];

function success(position){

  const lat = position.coords.latitude;
  const lng = position.coords.longitude;

  map.setView([lat, lng], 13);

  L.marker([lat, lng])
    .addTo(map)
    .bindPopup("You are here")
    .openPopup();

}

function error(){
  alert("Unable to retrieve location");
}

let map;

// Initialize map
function initMap() {

  map = L.map("map").setView([20.5937, 78.9629], 5);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap"
  }).addTo(map);

  loadMarkers();
  map.doubleClickZoom.disable();

  map.on("click", handleMapClick);
}


// When user clicks map
async function handleMapClick(e) {
  const lat = e.latlng.lat;
  const lng = e.latlng.lng;

  const title = prompt("Enter location title:");

  if (!title) return;

  const { error } = await supabase
    .from("map")
    .insert([{ lat, lng, title }]);

  if (error) {
    alert(error.message);
    return;
  }
  const { data, error2 } = await supabase
    .from("map").select("id").eq("lat",lat).eq("lng",lng).eq("title",title);

  addMarker(lat, lng, title,data.id);
 
}





// Add marker to map
async function addMarker(lat, lng, title,id ){

  const marker= L.marker([lat, lng])
    .addTo(map)
    .bindPopup(`<b>${title}</b>`);
    markers.push(marker);

     marker.on("dblclick", async function(e){
     e.target.remove();

    await supabase
     .from("map")
     .delete()
     .eq("id", id);
    });
    
    
}



// Load markers from database
async function loadMarkers() {

  const { data, error } = await supabase
    .from("map").select("*");

  if (error) {
    console.error(error);
    return;
  }

  data.forEach(loc => {
    addMarker(loc.lat, loc.lng, loc.title,loc.id);
   
  });
}


// Start map
initMap();