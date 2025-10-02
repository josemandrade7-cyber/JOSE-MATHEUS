import java.util.Scanner;

public class CalculadoraFisica {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.println("⚙ Calculadora de Física");

        // Velocidade Média
        System.out.print("Digite Δs (km): ");
        double ds = sc.nextDouble();
        System.out.print("Digite Δt (h): ");
        double dt = sc.nextDouble();
        if (dt > 0) {
            System.out.println("Velocidade Média = " + (ds / dt) + " km/h");
        } else {
            System.out.println("Erro: Δt não pode ser 0!");
        }

        // Força
        System.out.print("\nDigite massa (kg): ");
        double m = sc.nextDouble();
        System.out.print("Digite aceleração (m/s²): ");
        double a = sc.nextDouble();
        System.out.println("Força = " + (m * a) + " N");

        // Energia Cinética
        System.out.print("\nDigite massa (kg): ");
        double mEc = sc.nextDouble();
        System.out.print("Digite velocidade (m/s): ");
        double vEc = sc.nextDouble();
        System.out.println("Energia Cinética = " + (0.5 * mEc * vEc * vEc) + " J");

        // Potência
        System.out.print("\nDigite energia (J): ");
        double E = sc.nextDouble();
        System.out.print("Digite tempo (s): ");
        double t = sc.nextDouble();
        if (t > 0) {
            System.out.println("Potência = " + (E / t) + " W");
        } else {
            System.out.println("Erro: tempo não pode ser 0!");
        }

        // Pressão
        System.out.print("\nDigite força (N): ");
        double F = sc.nextDouble();
        System.out.print("Digite área (m²): ");
        double A = sc.nextDouble();
        if (A > 0) {
            System.out.println("Pressão = " + (F / A) + " Pa");
        } else {
            System.out.println("Erro: área não pode ser 0!");
        }

        sc.close();
    }
}
