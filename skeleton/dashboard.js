import { supabase } from "./supabase.js";

async function initDashboard() {

  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    window.location.href = "index.html";
    return;
  }

  document.getElementById("userEmail").textContent =
    "hi 👋 " + session.user.email;
}

initDashboard();
loadItems();






// 🚪 Logout
window.logout = async () => {
  await supabase.auth.signOut();
  window.location.href = "index.html";
};




// ===== Get current user =====
const { data: { user } } = await supabase.auth.getUser();





// ===== CREATE =====
window.addItem = async () => {
  const title = document.getElementById("title").value;
  const desc = document.getElementById("desc").value;
  console.log("inside additem");
  const { error } = await supabase
    .from("Contents")
    .insert([{ title, description: desc, user_id: user.id }]);

  if (error) alert(error.message);

  loadItems();
};






// ===== READ =====
async function loadItems() {
  const { data, error } = await supabase
    .from("Contents")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return alert(error.message);

  const list = document.getElementById("itemsList");
  list.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");
    div.className = "item";

    div.innerHTML = `
      <h4>${item.title}</h4>
      <p>${item.description || ""}</p>
      <div class="item-actions">
        <button onclick="editItem('${item.id}', '${item.title}', '${item.description}')">Edit</button>
        <button onclick="deleteItem('${item.id}')">Delete</button>
      </div>
    `;

    list.appendChild(div);
  });
}




// ===== UPDATE =====
window.editItem = async (id, oldTitle, oldDesc) => {
  const newTitle = prompt("Edit title:", oldTitle);
  const newDesc = prompt("Edit description:", oldDesc);

  if (!newTitle) return;

  await supabase
    .from("Contents")
    .update({ title: newTitle, description: newDesc })
    .eq("id", id);

  loadItems();
};






// ===== DELETE =====
window.deleteItem = async (id) => {
  if (!confirm("Delete item?")){ return;
  }
  console.log("confirm delete");
  console.log(id);

  await supabase
    .from("Contents")
    .delete()
    .eq("id", id);

  loadItems();
};




