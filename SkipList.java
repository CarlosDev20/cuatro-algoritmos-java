public class SkipList {
    // 50. Alturas fijas para repetir la demostracion. Cada nodo comparte sus niveles.
    static class Nodo {
        int id;
        Nodo[] sig;
        Nodo(int id, int altura) { this.id = id; sig = new Nodo[altura]; }
    }
    static boolean buscar(int objetivo) {
        Nodo inicio = new Nodo(Integer.MIN_VALUE, 3);
        Nodo[] ultimo = {inicio,inicio,inicio};
        int[][] datos = {{6,1},{13,2},{21,1},{28,3},{34,1},{47,2},{53,1},{66,3}};
        for (int[] par : datos) {
            Nodo x = new Nodo(par[0], par[1]);
            for (int l = 0; l < x.sig.length; l++) {
                ultimo[l].sig[l] = x;
                ultimo[l] = x;
            }
        }
        Nodo actual = inicio;
        for (int l = 2; l >= 0; l--) {
            while (actual.sig[l] != null && actual.sig[l].id < objetivo) {
                actual = actual.sig[l];
                System.out.println("Nivel "+l+" -> "+actual.id);
            }
        }
        return actual.sig[0] != null && actual.sig[0].id == objetivo;
    }

    public static void main(String[] args) {
        System.out.println("50. Skip List");
        boolean encontrado = buscar(53);
        System.out.println("53 encontrado: " + encontrado);
        boolean ausente = !buscar(52);
        System.out.println("52 ausente: " + ausente);
        if (!encontrado || !ausente) {
            throw new AssertionError("Se esperaba encontrar el 53 y descartar el 52");
        }
    }
}
