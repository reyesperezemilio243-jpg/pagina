// app.js - utilidades compartidas para el prototipo
// Nota: este archivo contiene utilidades simples que ayudan en la demo.
// No expone APIs ni manipula datos sensibles.

window.app = (function(){
  return {
    fetchJSON: async function(path){
      try{
        const r = await fetch(path);
        if(!r.ok) throw new Error('No se pudo cargar ' + path);
        return await r.json();
      }catch(e){
        console.error(e);
        return null;
      }
    }
  };
})();
