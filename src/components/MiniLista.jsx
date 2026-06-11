function MiniLista() {
    const tarefas = ["Estudar React", "Fazer exercícios", "Praticar código"]
    return (
        <ol>
            <li>{tarefas[0]}</li>
            <li>{tarefas[1]}</li>
            <li>{tarefas[2]}</li>
        </ol>
    )
}
export default MiniLista