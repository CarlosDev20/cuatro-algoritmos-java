public class MatricesEncadenadas {
    // 25. p contiene las dimensiones consecutivas. La diagonal cuesta cero.
    static long matrices(int... p) {
        int n = p.length-1;
        long[][] m = new long[n][n];
        for (int largo = 2; largo <= n; largo++) {
            for (int i = 0; i+largo <= n; i++) {
                int j = i+largo-1;
                m[i][j] = Long.MAX_VALUE;
                for (int k = i; k < j; k++) {
                    long costo = m[i][k]+m[k+1][j]+(long)p[i]*p[k+1]*p[j+1];
                    m[i][j] = Math.min(m[i][j], costo);
                    System.out.printf("Intervalo %c..%c, corte tras %c: %d%n",65+i,65+j,65+k,costo);
                }
            }
        }
        return m[0][n-1];
    }

    public static void main(String[] args) {
        System.out.println("25. Matrices encadenadas");
        long costo = matrices(10, 30, 5, 20);
        System.out.println("Mínimo: " + costo);
        if (costo != 2500) {
            throw new AssertionError("El mínimo esperado es 2500 multiplicaciones");
        }
    }
}
