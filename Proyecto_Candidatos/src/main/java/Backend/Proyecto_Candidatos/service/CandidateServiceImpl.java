package Backend.Proyecto_Candidatos.service;

import Backend.Proyecto_Candidatos.Exception.ResourceNotFoundException;
import Backend.Proyecto_Candidatos.model.Candidate;
import Backend.Proyecto_Candidatos.repository.CandidateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CandidateServiceImpl implements CandidateService{
    @Autowired
    private CandidateRepository candidateRepository;

    @Override
    public List<Candidate> findAll() {
        return candidateRepository.findAll();
    }

    @Override
    public Candidate findById(Long id) {
        return candidateRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Candidate not found"));
    }

    @Override
    public Candidate save(Candidate candidate) {
        return candidateRepository.save(candidate);
    }

    @Override
    public void deleteById(Long id) {
        candidateRepository.deleteById(id);
    }
}
