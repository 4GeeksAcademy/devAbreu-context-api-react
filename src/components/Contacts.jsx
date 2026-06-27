import React from 'react'
import { Link } from 'react-router-dom';
import useGlobalReducer from '../hooks/useGlobalReducer';


const Contacts = () => {
    const { store, dispatch } = useGlobalReducer();

    const handleDeleteContact = (contactId) => {
        //console.log(contactId)
       dispatch({type: "delete_contact", payload: contactId})
    };

    return (
        <>
            <ul>
                {store.contactos && store?.contactos?.map((contacto, index) => {
                    return <li key={contacto.id}><Link to={`/contact/${contacto.id}`}>{contacto.nombre}</Link><i className="fa-regular fa-trash-can" onClick={()=>{handleDeleteContact(contacto.id)}}></i></li>
                })}
            </ul>
            <Link to="/">BACK TO HOME</Link>
        </>
    )
}

export default Contacts