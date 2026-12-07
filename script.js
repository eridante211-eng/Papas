
// =====================================
// CONEXIÓN CON SUPABASE
// =====================================

const SUPABASE_URL = "https://ytknlhlfggkioapxuhsn.supabase.co";

const SUPABASE_KEY = "sb_publishable_MpeVbDGLBiC0GAgRhcaJ4w_4U0cUfNB";

const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);


// =====================================
// ELEMENTOS HTML
// =====================================

const formulario = document.getElementById("betForm");

const apostanteInput = document.getElementById("apostante");
const futuroPapaInput = document.getElementById("futuroPapa");
const tiempoInput = document.getElementById("tiempo");

const tabla = document.getElementById("betsTable");
const mensaje = document.getElementById("resultMessage");

const totalApuestas = document.getElementById("totalApuestas");
const totalNinos = document.getElementById("totalNinos");
const totalNinas = document.getElementById("totalNinas");


// =====================================
// MOSTRAR APUESTAS
// =====================================

async function mostrarApuestas() {

    mensaje.textContent = "Cargando apuestas...";

    const { data, error } = await db
        .from("apuestas")
        .select("*")
        .order("fecha_apuesta", { ascending: false });

    if (error) {
        console.error(error);
        mensaje.textContent = "Error al cargar las apuestas.";
        return;
    }

    tabla.innerHTML = "";

    let ninos = 0;
    let ninas = 0;

    data.forEach((apuesta) => {

        const fila = document.createElement("tr");

        const valores = [
            apuesta.apostante,
            apuesta.futuro_papa,
            apuesta.tiempo_estimado,
            apuesta.prediccion
        ];

        valores.forEach((valor) => {

            const celda = document.createElement("td");
            celda.textContent = valor;

            fila.appendChild(celda);

        });

        tabla.appendChild(fila);

        if (apuesta.prediccion === "niño") {
            ninos++;
        } else {
            ninas++;
        }

    });

    totalApuestas.textContent = data.length;
    totalNinos.textContent = ninos;
    totalNinas.textContent = ninas;

    mensaje.textContent = "Apuestas actualizadas.";

}


// =====================================
// REGISTRAR APUESTA
// =====================================

formulario.addEventListener("submit", async function(event) {

    event.preventDefault();

    const apostante = apostanteInput.value.trim();
    const futuroPapa = futuroPapaInput.value.trim();
    const tiempo = tiempoInput.value.trim();

    const seleccion = document.querySelector(
        'input[name="prediccion"]:checked'
    );

    if (!apostante || !futuroPapa || !tiempo || !seleccion) {

        mensaje.textContent = "Completa todos los campos.";
        return;

    }

    const nuevaApuesta = {

        apostante: apostante,
        futuro_papa: futuroPapa,
        tiempo_estimado: tiempo,
        prediccion: seleccion.value

    };

    mensaje.textContent = "Registrando apuesta...";

    const { error } = await db
        .from("apuestas")
        .insert([nuevaApuesta]);

    if (error) {

        console.error(error);
        mensaje.textContent = "No se pudo registrar la apuesta.";
        return;

    }

    formulario.reset();

    mensaje.textContent = "¡Apuesta registrada correctamente!";

    await mostrarApuestas();

});


// =====================================
// INICIAR PÁGINA
// =====================================

mostrarApuestas();
