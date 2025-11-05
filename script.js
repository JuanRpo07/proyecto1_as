
setTimeout(()=>{
  
    // Defino las vaiables a utilizar
    const nombre = prompt("Ingresa TU Nombre: ");
    const apellido = Prompt("Ingresa Tu Apellido: ");
    const edad = Number(prompt("Ingresa Tu Edad: "));

    //Variable que guarda mensaje generado 
    let mensaje;

    //Genero mensaje de acuerdo a la edad ingresada 
  
  if (edad < 18) {
    mensaje = "No tienes permitida la entrada!"; 
  } else if (edad === 18) {
    mensaje = "puedes Ingresar solo por 2 horas";
  } else {
    mensaje = "puedes ingresar tranquilamente !";
  }

  // Impresion de resultados
  alert(`${nombre} ${apellido} \npor tener ${edad} años, \n${mensaje}`);

},500);