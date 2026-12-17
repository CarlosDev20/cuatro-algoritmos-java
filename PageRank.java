import java.util.Arrays;
import java.util.Locale;

public class PageRank {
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

    public static void main(String[] args) {
        System.out.println("14. PageRank");
        double[] r = pageRank();
        if (Math.abs(r[2] - 0.3974) > 0.0001 || !(r[2] > r[0] && r[0] > r[1])) {
            throw new AssertionError("La Guía debe quedar por delante de Inicio y Avisos");
        }
    }
}
