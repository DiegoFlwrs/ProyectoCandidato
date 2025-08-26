package Backend.Proyecto_Candidatos.model;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.sql.Timestamp;

@Entity
@Data
@Table(name = "candidates")
public class Candidate {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String gender;
    private BigDecimal salary;
    private BigDecimal expectedSalary;
    private String position;
    private Integer experience;

    @CreationTimestamp
    private Timestamp createdAt;

}
