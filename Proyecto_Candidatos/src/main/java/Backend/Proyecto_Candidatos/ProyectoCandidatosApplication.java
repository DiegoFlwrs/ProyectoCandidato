package Backend.Proyecto_Candidatos;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@SpringBootApplication
public class ProyectoCandidatosApplication {

	public static void main(String[] args) {
		//BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
		//String rawPassword = "user"; // Cambia esto a la contraseña que deseas encriptar
		//String encodedPassword = encoder.encode(rawPassword);
		//System.out.println(encodedPassword);
		SpringApplication.run(ProyectoCandidatosApplication.class, args);
	}

}
