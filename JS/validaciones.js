export const validarCantidadCaracteres = (input, min, max) => {
  if (input.value.length >= min && input.value.length <= max) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    return true;
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    return false;
  }
};

// texto@texto.texto

export const validarEmail= (input)=>{
    const regExp = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/
    console.log(regExp.test(input.value))
    if(regExp.test(input.value)){
      input.classList.add("is-valid");
      input.classList.remove("is-invalid");
      return true;
    } else {
      input.classList.add("is-invalid");
      input.classList.remove("is-valid");
      return false;
    }
}

export const validarTelefono = (input) => {
  const regExp = /^[0-9]{10}$/; // Solo 10 dígitos
  if (regExp.test(input.value)) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    return true;
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    return false;
  }
};

export const validarURL = (input) => {
  if (input.value.trim() === "") {
    // Si está vacio y es opcional, lo tomamos como válido
    input.classList.remove("is-valid", "is-invalid");
    return true;
  }
  try {
    new URL(input.value);
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    return true;
  } catch {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    return false;
  }
};
