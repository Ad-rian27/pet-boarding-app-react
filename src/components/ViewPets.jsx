import axios from 'axios';
import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar';

const ViewPets = () => {

    const [petdata, changeDate] = useState([]);

    const fetchData = () => {
        axios.post("http://localhost:4000/view-pet", petdata).then(
            (response) => {
                changeDate(response.data)
            }).catch(
                (err) => {
                    console.error("Error fetching entries: ", err)
                }
            )
    }

    useEffect(
        () => {
            fetchData();
        }, []
    )

    return (
        <div>

            <NavigationBar />
            <div className="container mt-5">
                <div className="card shadow-sm border-0 rounded-3">
                    <div className="card-body">
                        <div className="table-responsive">
                            <table className="table table-hover table-bordered align-middle text-center">
                                <thead className="table-warning">
                                    <tr>
                                        <th>Booking ID</th>
                                        <th>Pet Name</th>
                                        <th>Pet Type</th>
                                        <th>Breed</th>
                                        <th>Age</th>
                                        <th>Weight</th>
                                        <th>Vaccination Status</th>
                                        <th>Owner Name</th>
                                        <th>Phone</th>
                                        <th>Email</th>
                                        <th>Check-in Date</th>
                                        <th>Check-out Date</th>
                                        <th>Kennel Number</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {petdata.map((value, index) => (
                                        <tr key={index}>
                                            <td className="fw-semibold">{value.bookingID}</td>
                                            <td>{value.petName}</td>
                                            <td>{value.petType}</td>
                                            <td>{value.breed}</td>
                                            <td>{value.age}</td>
                                            <td>{value.weight}</td>
                                            <td>{value.vaccStatus}</td>
                                            <td>{value.ownerName}</td>
                                            <td>{value.phone}</td>
                                            <td>{value.email}</td>
                                            <td>{value.checkIn}</td>
                                            <td>{value.checkOut}</td>
                                            <td>{value.kenNo}</td>
                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>
                    </div>
                </div>
            </div>



        </div>
    )
}

export default ViewPets