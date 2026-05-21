const products={watchProducts:[['Classic Gold Watch',12500,'https://images.unsplash.com/photo-1523275335684-37898b6baf30']]};
let cart=[];
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));document.getElementById(id).classList.add('active')}
function toggleCategoryMenu(){document.getElementById('categoryMenu').classList.toggle('active')}
function toggleUserMenu(){document.getElementById('userMenu').classList.toggle('active')}
