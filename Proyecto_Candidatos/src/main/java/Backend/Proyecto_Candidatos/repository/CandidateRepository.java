package Backend.Proyecto_Candidatos.repository;

import Backend.Proyecto_Candidatos.model.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CandidateRepository extends JpaRepository<Candidate,Long> {
}
