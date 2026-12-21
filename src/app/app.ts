import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root', //punto de entrada. Angular busca esa etiqueta HTML y renderiza dentro de ella todo el contenido de app.html
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  /*
  Al hacer clic en el botón, se ejecuta this.title.set(...). Angular detecta automáticamente que el valor de esa Signal ha cambiado y actualiza únicamente el texto dentro del <h1> en el navegador, sin que tengas que usar document.querySelector ni innerHTML como en JavaScript puro.
  • protected: Permite que title se use dentro de su propio HTML (app.html) y en clases que hereden de App, pero lo oculta fuera del componente.
  • readonly: Evita que alguien reemplace accidentalmente la Signal entera (this.title = otraCosa), aunque sí te permite cambiar su valor interno usando this.title.set('nuevo texto'), que es exactamente lo que hace tu botón. Es una buena práctica que Angular CLI añade por defecto.
  */
  protected readonly title = signal('mi segundo angular');
  changeTitle() {
    this.title.set('¡Título cambiado por Signal!');
  }
}
