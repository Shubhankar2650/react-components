import React from 'react'

const TIcketForm = ({ dispatch }) => {
    const [title, setTitle] = React.useState('');
    const [description, setDescription] = React.useState('');
    const [priority, setPriority] = React.useState('low');



    const handleTitleChange = (e) => {
        setTitle(e.target.value);
    };
    const handleDescriptionChange = (e) => {
        setDescription(e.target.value);
    };

    const handlePriorityChange = (e) => {
        setPriority(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const ticketData = {
            id: new Date().toISOString(),
            title,
            description,
            priority
        }

        console.log(ticketData);

    }
    return (
        <div className='ticket-form-container'>
            <h1>Ticket Bug Blaster</h1><br />
            <form action="" className='ticket-form' onSubmit={handleSubmit}>
                <label htmlFor="title">Title</label><br />
                <input type="text" name="title" id="title" value={title} onChange={(e) => handleTitleChange(e)} /><br />

                <label htmlFor="description">Description</label><br />
                <textarea name="description" id="description" rows={10} value={description} onChange={handleDescriptionChange}></textarea><br />

                <fieldset>
                    <legend>Priority</legend>
                    <div className='radio-container'>
                        <input type="radio" name="priority" id="low" /> <label htmlFor="low">Low</label>
                        <input type="radio" name="priority" id="medium" /><label htmlFor="medium">Medium</label>
                        <input type="radio" name="priority" id="high" /><label htmlFor="high">High</label>
                    </div>
                </fieldset>
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default TIcketForm