import java.util.Arrays;
import java.util.Locale;

public class CuatroAlgoritmos {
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

    // 14. A enlaza a B y C, B a C, C a A. Todos tienen salidas.
    static double[] pageRank() {
        int[][] enlaces = {{1,2},{2},{0}};
        double d = 0.85;
        double[] r = {1.0/3, 1.0/3, 1.0/3};
        for (int t = 1; t <= 200; t++) {
            double[] nuevo = new double[3];
            Arrays.fill(nuevo, (1-d)/3);
            for (int i = 0; i < 3; i++)
                for (int j : enlaces[i]) nuevo[j] += d*r[i]/enlaces[i].length;
            double cambio = 0;
            for (int i = 0; i < 3; i++) cambio += Math.abs(nuevo[i]-r[i]);
            r = nuevo;
            if (t <= 2 || cambio < 1e-10)
                System.out.printf(Locale.ROOT,"Paso %d: A %.6f B %.6f C %.6f%n",t,r[0],r[1],r[2]);
            if (cambio < 1e-10) break;
        }
        return r;
    }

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
        String ids = rango(42,68);
        System.out.println("9. B+ [42,68]: "+ids);
        System.out.println("14. PageRank");
        double[] r = pageRank();
        System.out.println("25. Matrices");
        long costo = matrices(10,30,5,20);
        System.out.println("Minimo: "+costo);
        System.out.println("50. Skip List");
        boolean ok = buscar(53);
        System.out.println("53 encontrado: "+ok);
        boolean ausente = !buscar(52);
        System.out.println("52 ausente: "+ausente);
        if (!ids.equals("42 55 60 68") || !rango(30,30).equals("30")
            || Math.abs(r[2]-0.3974)>0.0001 || !(r[2]>r[0] && r[0]>r[1])
            || costo!=2500 || !ok || !ausente) throw new AssertionError();
    }
}