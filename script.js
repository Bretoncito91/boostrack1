document.getElementById('formulario').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto.');
    this.reset();
  });

  document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formulario");
    
    function mostrarAlerta(mensaje, tipo="success"){
    
    const alerta = document.createElement("div");
    
    alerta.className = `alert alert-${tipo} alert-dismissible fade show`;
    alerta.role = "alert";
    
    alerta.innerHTML = `
    ${mensaje}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const contenedor = document.querySelector("#contacto .container");
    
    contenedor.prepend(alerta);
    
    setTimeout(()=>{
    alerta.remove();
    },4000);
    
    }
    
    formulario.addEventListener("submit", function(e){
    
    e.preventDefault();
    
    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const mensaje = document.getElementById("mensaje").value;
    
    if(nombre === "" || email === "" || mensaje === ""){
    mostrarAlerta("Por favor completa todos los campos","danger");
    }else{
    mostrarAlerta("Mensaje enviado correctamente","success");
    formulario.reset();
    }
    
    });
    
    const modalHTML = `
    <div class="modal fade" id="miModal" tabindex="-1">
    <div class="modal-dialog">
    <div class="modal-content">
    
    <div class="modal-header">
    <h5 class="modal-title">Información del servicio</h5>
    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
    </div>
    
    <div class="modal-body">
    <p>Gracias por tu interés en nuestros servicios. Contáctanos para más información.</p>
    </div>
    
    <div class="modal-footer">
    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
    </div>
    
    </div>
    </div>
    </div>
    `;
    
    document.body.insertAdjacentHTML("beforeend", modalHTML);
    
    const botones = document.querySelectorAll(".card .btn");
    
    botones.forEach(boton=>{
    
    boton.addEventListener("click", function(e){
    
    e.preventDefault();
    
    const modal = new bootstrap.Modal(document.getElementById("miModal"));
    
    modal.show();
    
    });
    
    });
    
    });