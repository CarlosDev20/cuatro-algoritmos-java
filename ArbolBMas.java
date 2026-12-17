public class ArbolBMas {
    // 9. Indice B+ de dos niveles ya construido. Cada separador abre la hoja derecha.
    static class Hoja {
        int[] claves;
        Hoja siguiente;
        Hoja(int... claves) { this.claves = claves; }
    }
    static String rango(int desde, int hasta) {
        int[] raiz = {30, 60};
        Hoja[] hojas = {new Hoja(12, 18, 26), new Hoja(30, 42, 55), new Hoja(60, 68, 79)};
        for (int j = 1; j < hojas.length; j++) hojas[j-1].siguiente = hojas[j];
        int i = 0;
        while (i < raiz.length && desde >= raiz[i]) i++;
        StringBuilder salida = new StringBuilder();
        for (Hoja h = hojas[i]; h != null; h = h.siguiente) {
            for (int id : h.claves) {
                if (id > hasta) return salida.toString().trim();
                if (id >= desde) salida.append(id).append(' ');
            }
        }
        return salida.toString().trim();
    }

    public static void main(String[] args) {
        String ids = rango(42, 68);
        System.out.println("9. B+ [42,68]: " + ids);
        if (!ids.equals("42 55 60 68") || !rango(30, 30).equals("30")) {
            throw new AssertionError("El intervalo inclusivo devolvió claves inesperadas");
        }
    }
}
