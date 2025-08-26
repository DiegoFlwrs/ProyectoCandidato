package Backend.Proyecto_Candidatos.service;

import Backend.Proyecto_Candidatos.model.Candidate;

import java.util.List;

public interface CandidateService {
    List<Candidate> findAll();
    Candidate findById(Long id);
    Candidate save(Candidate candidate);
    void deleteById(Long id);
}
