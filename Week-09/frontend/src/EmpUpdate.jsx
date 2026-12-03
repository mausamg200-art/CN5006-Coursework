
import React, { useState } from 'react';

function EmpUpdate() {
    const [gender, setGender] = useState('');
    const [salary, setSalary] = useState('');

    const updateSalary = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                'https://legendary-space-sniffle-x5qqgp76jjqp3prrj-5000.app.github.dev/api/persons/update-salary',
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        gender: gender,
                        salary: Number(salary)
                    })
                }
            );

            if (response.ok) {
                alert('Salary updated successfully');
            } else {
                alert('Error updating salary');
            }
        } catch (error) {
            console.log(error);
            alert('Unable to connect to server');
        }
    };

    return (
        <div>
            <h2>Update Employee Salary</h2>

            <form onSubmit={updateSalary}>
                <input
                    type="text"
                    placeholder="Gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="New Salary"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    required
                />

                <button type="submit">Update Salary</button>
            </form>
        </div>
    );
}

export default EmpUpdate;
