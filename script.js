const albums = [
    "De Mysteriis Dom Sathanas",
    "Reign of Blood",
    "Ride the Lightning",
    "Painkiller",
    "Iron Fist",
  ];
  
  const botonClick = document.querySelector('#btnClick');
  botonClick.addEventListener('click', (e) => {
    console.log('Evento de click:', e);
  });
  
  const inputFoco = document.querySelector('.input-foco');
  inputFoco.addEventListener('focus', (e) => {
    console.log('Valor al obtener foco:', e.target.value);
  });
  
  const inputCambio = document.querySelector('.input-cambio');
  inputCambio.addEventListener('input', (e) => {
    console.log('Valor actual del input:', e.target.value);
  });
  
  const listaDeAlbums = document.createElement('ul');
  albums.forEach(album => {
    const itemLista = document.createElement('li');
    itemLista.textContent = album;
    listaDeAlbums.appendChild(itemLista);
  });
  document.body.appendChild(listaDeAlbums);