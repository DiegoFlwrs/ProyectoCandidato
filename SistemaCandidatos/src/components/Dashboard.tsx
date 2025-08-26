import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import Swal from 'sweetalert2';

interface Candidate {
    id: number;
    name: string;
    email: string;
    gender: 'M' | 'F' | 'O';
    salary: number;
    expectedSalary: number;
    position: string;
    experience: number; 
    createdAt?: string; 
}

interface DashboardProps {
    token: string;
    onLogout: () => void;
}

interface DecodedToken {
    roles: string[];
}

interface NewCandidate {
    name: string;
    email: string;
    gender: 'M' | 'F' | 'O';
    salary: number;
    expectedSalary: number;
    position: string;
    experience: number;
}

const Dashboard: React.FC<DashboardProps> = ({ token, onLogout }) => {
    const [data, setData] = useState<Candidate[]>([]);
    const [role, setRole] = useState<string>(''); 

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('/api/candidates', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setData(response.data);
                const decodedToken = jwtDecode<DecodedToken>(token);
                const userRole = decodedToken.roles[0]; 
                setRole(userRole);
            } catch (error) {
                console.error('Error al obtener datos:', error);
            }
        };
        fetchData();
    }, [token]);

    const isAdmin = role === 'ROLE_ADMIN';
    //borrar candidate
    const deleteCandidate = async (id: number) => {
        try {
            await axios.delete(`/api/candidates/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setData(data.filter(candidate => candidate.id !== id));
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Operación Fallida",
                text: "Error al eliminar el candidato"
              });
        }
    };

    //nuevo candidate
    const [newCandidate, setNewCandidate] = useState<Omit<NewCandidate, 'id' | 'createdAt'>>({
        name: '',
        email: '',
        gender: 'M',
        salary: 0,
        expectedSalary: 0,
        position: '',
        experience: 0,
    });

    const createCandidate = async () => {
        try {
            const response = await axios.post('/api/candidates', newCandidate, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setData([...data, response.data]); 
            setNewCandidate({ name: '', email: '', gender: 'M', salary: 0, expectedSalary:0, position: '', experience: 0 });
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Candidato Guardado",
                showConfirmButton: false,
                timer: 1200
              });
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Operación Fallida",
                text: "Error al crear el candidato"
              });
        }
    };

    //actualizar

    const [editingCandidate, setEditingCandidate] = useState<Candidate | null>(null);

    const updateCandidate = async () => {
        if (editingCandidate) {
            try {
                const response = await axios.put(`/api/candidates/${editingCandidate.id}`, { ...newCandidate }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setData(data.map(candidate => (candidate.id === response.data.id ? response.data : candidate)));
                setEditingCandidate(null); 
                setNewCandidate({ name: '', email: '', gender: 'M', salary: 0, expectedSalary:0, position: '', experience: 0 });
            } catch (error) {
                Swal.fire({
                    icon: "error",
                    title: "Operación Fallida",
                    text: "Error al actualizar el candidato"
                  });
            }
        }
    };

     const ObtenerDatos = async (candidate: Candidate) => {
        try {
            const response = await axios.get(`/api/candidates/${candidate.id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const fetchedCandidate = response.data;
            setEditingCandidate(fetchedCandidate);
            setNewCandidate({
                name: fetchedCandidate.name,
                email: fetchedCandidate.email,
                gender: fetchedCandidate.gender,
                salary: fetchedCandidate.salary,
                expectedSalary: fetchedCandidate.expectedSalary,
                position: fetchedCandidate.position,
                experience: fetchedCandidate.experience,
            });
            
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Operación Fallida",
                text: "Error al obtener los datos del candidato"
              });
        }
    };
    return (
        <div className='dash'>
            <nav className="navbar bg-body-tertiary" style={{padding: 0}}>
                <div className="container-fluid nvr">
                    <a className="navbar-brand" style={{color: "white"}}>
                    <img style={{marginRight: 10}} src="https://cdn-icons-png.flaticon.com/512/8899/8899687.png" alt="Logo" width="30" height="30" className="d-inline-block align-text-top"/>
                    Dashboard - {isAdmin &&(<span>ADMIN</span>)} {!isAdmin &&(<span>USER</span>)}
                    </a>
                    <button className='btn-Logout' onClick={onLogout}>Cerrar Sesión</button>
                </div>
            </nav>
            <div style={{padding:20}}>
                <h2 className='title'>Registro de Candidatos</h2>
                <table className="table table-striped table-hover  table-bordered">
                    <thead>
                        <tr className="table-primary">
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Correo</th>
                            <th>Género</th>
                            <th>Salario</th>
                            <th>Salario Esperado</th>
                            <th>Puesto</th>
                            <th>Experiencia</th>
                            {isAdmin && <th>Acciones</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.gender}</td>
                                <td>{item.salary}</td>
                                <td>{item.expectedSalary}</td>
                                <td>{item.position}</td>
                                <td>{item.experience} años</td>
                                {isAdmin && (
                                    <td>
                                        <i className="fa-solid fa-square-pen edit" data-bs-toggle="modal" data-bs-target="#staticBackdrop2" onClick={()=>{
                                            ObtenerDatos(item)
                                        }}></i>
                                        <i className="fa-solid fa-trash-can borr"  onClick={()=> {
                                            Swal.fire({
                                                title: "¿Desea Eliminar este Registro?",
                                                icon: "warning",
                                                showCancelButton: true,
                                                confirmButtonColor: "#3085d6",
                                                cancelButtonColor: "#d33",
                                                confirmButtonText: "Confirmar"
                                              }).then((result) => {
                                                if (result.isConfirmed) {
                                                    deleteCandidate(item.id)
                                                  Swal.fire({
                                                    title: "Registro Eliminiado",
                                                    icon: "success"
                                                  });
                                                }
                                              });
                                            }}></i>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
                {isAdmin && (
                    <div style={{textAlign:"end"}}>
                        <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#staticBackdrop"> Añadir</button>
                    </div>
                )}
                
            <div  className="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex={-1} aria-labelledby="staticBackdropLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Agregar Candidato</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                                <table>
                                    <tbody>
                                    <tr>
                                        <td>Nombre</td>
                                        <td>
                                            <input
                                                type="text"
                                                value={newCandidate.name}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, name: e.target.value })}
                                                required
                                                className='form-control'
                                            />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Correo</td>
                                        <td>
                                            <input
                                                type="email"
                                                value={newCandidate.email}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, email: e.target.value })}
                                                required
                                                className='form-control'
                                            />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Género</td>
                                        <td>
                                            <select
                                                value={newCandidate.gender}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, gender: e.target.value as 'M' | 'F' | 'O' })}
                                                required
                                                className='form-select'
                                            >
                                                <option value="M">Masculino</option>
                                                <option value="F">Femenino</option>
                                                <option value="O">Otro</option>
                                            </select>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Salario</td>
                                        <td>
                                            <input
                                                type="text"
                                                value={newCandidate.salary}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, salary: +e.target.value })}
                                                required
                                                className='form-control'
                                            />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Salario Esperado</td>
                                        <td>
                                            <input
                                                type="text"
                                                value={newCandidate.expectedSalary}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, expectedSalary: +e.target.value })}
                                                required
                                                className='form-control'
                                            />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Puesto</td>
                                        <td>
                                            <input
                                                type="text"
                                                value={newCandidate.position}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, position: e.target.value })}
                                                required
                                                className='form-control'
                                            />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Años de Experiencia</td>
                                        <td>
                                            <input
                                                type="text"
                                                value={newCandidate.experience}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, experience: +e.target.value })}
                                                required
                                                className='form-control'
                                            />
                                        </td>
                                    </tr>
                                    </tbody>
                                </table>

                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-danger" data-bs-dismiss="modal" onClick={()=> setNewCandidate({ name: '', email: '', gender: 'M', salary: 0, expectedSalary:0, position: '', experience: 0 })}>Cerrar</button>
                            <button type="button" className="btn btn-primary" data-bs-dismiss="modal" onClick={()=>{
                               if (
                                !newCandidate.name ||
                                !newCandidate.email ||
                                !newCandidate.gender ||
                                !newCandidate.salary ||
                                !newCandidate.expectedSalary ||
                                !newCandidate.position ||
                                !newCandidate.experience
                            ) {
                                Swal.fire({
                                    icon: "error",
                                    title: "No se registro",
                                    text: "Completar todos los Campos por favor"
                                  });
                            } else {
                                createCandidate();
                            }
                                }}>Guardar</button>
                        </div>
                    </div>
                </div>
            </div>




            <div  className="modal fade" id="staticBackdrop2" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex={-1} aria-labelledby="staticBackdropLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Editar Candidato</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                                <table>
                                   <tbody>
                                    <tr>
                                        <td>Nombre</td>
                                        <td>
                                            <input
                                                type="text"
                                                value={newCandidate.name}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, name: e.target.value })}
                                                required
                                                className='form-control'
                                            />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Correo</td>
                                        <td>
                                            <input
                                                type="email"
                                                value={newCandidate.email}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, email: e.target.value })}
                                                required
                                                className='form-control'
                                            />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Género</td>
                                        <td>
                                            <select
                                                value={newCandidate.gender}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, gender: e.target.value as 'M' | 'F' | 'O' })}
                                                required
                                                className='form-select'
                                            >
                                                <option value="M">Masculino</option>
                                                <option value="F">Femenino</option>
                                                <option value="O">Otro</option>
                                            </select>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Salario</td>
                                        <td>
                                            <input
                                                type="text"
                                                value={newCandidate.salary}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, salary: +e.target.value })}
                                                required
                                                className='form-control'
                                            />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Salario Esperado</td>
                                        <td>
                                            <input
                                                type="text"
                                                value={newCandidate.expectedSalary}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, expectedSalary: +e.target.value })}
                                                required
                                                className='form-control'
                                            />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Puesto</td>
                                        <td>
                                            <input
                                                type="text"
                                                value={newCandidate.position}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, position: e.target.value })}
                                                required
                                                className='form-control'
                                            />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Años de Experiencia</td>
                                        <td>
                                            <input
                                                type="text"
                                                value={newCandidate.experience}
                                                onChange={(e) => setNewCandidate({ ...newCandidate, experience: +e.target.value })}
                                                required
                                                className='form-control'
                                            />
                                        </td>
                                    </tr>
                                    </tbody>
                                </table>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-danger" data-bs-dismiss="modal" onClick={()=> setNewCandidate({ name: '', email: '', gender: 'M', salary: 0, expectedSalary:0, position: '', experience: 0 })}>Cerrar</button>
                            <button type="button" className="btn btn-primary" data-bs-dismiss="modal" onClick={()=>{
                                updateCandidate()
                                Swal.fire({
                                    position: "top-end",
                                    icon: "success",
                                    title: "Candidato Actualizado",
                                    showConfirmButton: false,
                                    timer: 1200
                                });
                                }}>Editar</button>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </div>
    );
};

export default Dashboard;


