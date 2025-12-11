public class CounterModel
{
    private int _count = 0;

    // Propiedad para acceder al valor actual del contador
    public int Count
    {
        get { return _count; }
    }

    // Método para incrementar el contador
    public void Increment()
    {
        _count++;
    }
}