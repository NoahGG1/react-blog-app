import {useState} from 'react';
import {Link} from 'react-router-dom';

function ContactPage(){
    const [formData, setFormData] = useState({
        name: '', email: '', message: ''
    });
    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData({
            ...formData, [name]: value
        });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Thank you ${formData.name}! Your message has been recieved.`);
        setFormData({name: '', email: '', message: ''});
    };
    return(
        <div className = "contact-page">
            <Link to ="/" className = "back-link">Back to Home</Link>
            <h1>Contact Me</h1>
            <p>Have a question? Send me a message!</p>

            <form onSubmit ={handleSubmit} className= "contact-form">
                <div className= "form-group">
                    <label>Name:</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className= "form-group">
                    <label>Email:</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className= "form-group">
                    <label>Message:</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} rows="5" required />
                </div>
                <button type= "submit" className= "submit-btn">Send Message</button>
            </form>
        </div>
    );
}

export default ContactPage;