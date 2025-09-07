(function(){
    
     document.getElementById("fotoPerfil").addEventListener("change", function(event) {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
          document.querySelector("img[alt='Foto de perfil']").src = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
})