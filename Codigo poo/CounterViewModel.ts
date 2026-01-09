import { CounterModel } from './CounterModel'; // Asumiendo que CounterModel está en un archivo separado

/**
 * Clase ViewModel: Expone datos y comandos (acciones) para la View.
 * En una aplicación real (React/Angular/Vue), la lógica de
 * "notificación de cambio" la manejaría el framework o un gestor de estado.
 */
export class CounterViewModel {
    // --- El Model ---
    private readonly _model: CounterModel;

    constructor() {
        this._model = new CounterModel();
        // Nota: En TypeScript, el "comando" es simplemente el método.
    }

    // --- Propiedades para la View (Data Binding) ---
    /**
     * Esta propiedad calcula la cadena de texto para la visualización (CountDisplay de C#).
     */
    public get countDisplay(): string {
        return `Clicks: ${this._model.count}`;
    }

    // --- Comandos para la View (Action Binding) ---
    /**
     * El método que se ejecuta al presionar el botón (IncrementCommand de C#).
     * @param parameter (opcional) Mantiene la firma de ICommand aunque no se use.
     */
    public incrementCounter(parameter?: any): void {
        // 1. Llama al Model para realizar la lógica de negocio
        this._model.increment();

        // 2. En un entorno TypeScript/Framework real:
        //    * Si usa React: La función que contiene el ViewModel sería un componente
        //      y usaría `this.forceUpdate()` o una función de `useState` para re-renderizar.
        //    * Si usa Angular/Vue: Las propiedades serían Observables o variables reactivas
        //      que automáticamente forzarían la actualización del `countDisplay`.

        // Nota: Aquí no hay OnPropertyChanged, la View que usa este ViewModel
        // debe tener su propio mecanismo de reactividad para re-leer `countDisplay`.

        console.log(`Contador incrementado. Nuevo valor: ${this.countDisplay}`);
    }
}