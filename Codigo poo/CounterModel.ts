/**
 * Clase Model: Contiene la lógica de negocio y el estado (el contador).
 */
export class CounterModel {
    private _count: number = 0;

    // Propiedad (getter) para acceder al valor actual del contador
    public get count(): number {
        return this._count;
    }

    /**
     * Método para incrementar el contador.
     */
    public increment(): void {
        this._count++;
    }
}