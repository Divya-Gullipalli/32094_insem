import React, { useState } from 'react';

const Todo = () => {
    const [task, settask] = useState('');
    const [tasks, settasks] = useState([]);

    const addtask = () => {
        if (task !== '') {
            settasks([...tasks, task]);
            settask('');
        }
    };

    const pageStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        margin: 0,
        backgroundColor: '#f0f0f0',
    };

    const containerStyle = {
        backgroundColor: '#fff',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
        width: '300px',
    };

    const titleStyle = {
        backgroundColor: 'purple',
        color: 'white',
        padding: '10px',
        borderRadius: '5px',
        marginBottom: '20px',
    };

    const inputStyle = {
        padding: '10px',
        width: '200px',
        marginRight: '10px',
        borderRadius: '5px',
        border: '1px solid #ccc',
    };

    const buttonStyle = {
        padding: '10px 20px',
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
    };

    const olStyle = {
        textAlign: 'left',
        listStyleType: 'decimal',
        paddingLeft: '20px',
        marginTop: '20px',
    };

    return (
        <div style={pageStyle}>
            <div style={containerStyle}>
                <h1 style={titleStyle}>EMPLOYE TO DO LIST</h1>
                <form action=" ">
                    <input
                        type="text"
                        value={task}
                        onChange={(e) => settask(e.target.value)}
                        style={inputStyle}
                    />
                    <input
                        type="button"
                        onClick={addtask}
                        value="ADD"
                        style={buttonStyle}
                    />
                </form>
                <ol style={olStyle}>
                    {tasks.map((element, index) => {
                        return <li key={index}>{element}</li>;
                    })}
                </ol>
            </div>
        </div>
    );
};

export default Todo;
