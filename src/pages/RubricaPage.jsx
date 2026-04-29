import travels from "../data/travel"
import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

export default function RubricaPage() {
    const { id } = useParams()
    console.log(id)

    const [travel, setTravel] = useState({})

    useEffect(() => {
        const singleTravel = travels.find(travel => travel.id == id)
        console.log(singleTravel)
        setTravel(singleTravel)
    }, [id])



    return (
        <div className="container">
            <h1 className="text-center">Rubrica partecipanti</h1>
            <div className="row">
                <div className="col">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>NUMERO</th>
                                <th>NOME COGNOME</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                travel?.participants?.map((partecipant, index) => (
                                    <tr key={partecipant.id}>
                                        <td>{index + 1}</td>
                                        <td>{partecipant.name}</td>
                                        <td><Link
                                            to={`/participants/${partecipant.id}`}
                                            className="btn btn-secondary btn-sm" >
                                            Vai al profilo
                                        </Link></td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

    )
}