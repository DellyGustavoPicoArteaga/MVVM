using System.ComponentModel;
using System.Windows.Input; // Para ICommand (acción/botón)

public class CounterViewModel : INotifyPropertyChanged
{
    // Implementación de INotifyPropertyChanged
    public event PropertyChangedEventHandler PropertyChanged;

    protected void OnPropertyChanged(string propertyName)
    {
        PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(propertyName));
    }

    // --- El Model ---
    private readonly CounterModel _model;

    public CounterViewModel()
    {
        _model = new CounterModel();
        // Inicializa el comando que se enlaza al botón
        IncrementCommand = new RelayCommand(IncrementCounter);
    }

    // --- Propiedades para la View (Data Binding) ---
    // Esta propiedad es la que la View "observa"
    public string CountDisplay
    {
        get { return $"Clicks: {_model.Count}"; }
    }

    // --- Comandos para la View (Action Binding) ---
    public ICommand IncrementCommand { get; private set; }

    private void IncrementCounter(object parameter)
    {
        // 1. Llama al Model para realizar la lógica de negocio
        _model.Increment();

        // 2. Notifica a la View que la propiedad de visualización ha cambiado
        //    para que la UI se actualice automáticamente.
        OnPropertyChanged(nameof(CountDisplay));
    }
}

// Clase de utilidad básica para implementar ICommand fácilmente
public class RelayCommand : ICommand
{
    private readonly Action<object> _execute;

    public event EventHandler CanExecuteChanged;

    public RelayCommand(Action<object> execute)
    {
        _execute = execute;
    }

    public bool CanExecute(object parameter) => true;

    public void Execute(object parameter) => _execute(parameter);
}