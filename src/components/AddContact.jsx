import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import useGlobalReducer from '../hooks/useGlobalReducer';

const AddContact = () => {

  const { store, dispatch } = useGlobalReducer();

  const [contact, setContact] = useState({});

  const handleOnchage = (event) => {
    setContact((prev) => {
      return {
        ...prev,
        id: store.contactos.length + 1,
        [event.target.name]: event.target.value
      }
    })
  };

  const handleAddContact = () => {
    dispatch({ type: "add_contact", payload: contact });
   
  }
  return (
    <>
      <input
        className="form-control"
        type="text"
        name="nombre"
        placeholder="Escribe el nombre del contacto"
        onChange={handleOnchage}
      />
      <input
        className="form-control"
        type="text"
        name="numero"
        placeholder="Escribe el número del contacto"
        onChange={handleOnchage}
      />
      <button type="button" className="btn btn-success" onClick={handleAddContact}>Agregar Contacto</button>

      <Link className="btn btn-info" to="/">Back to home</Link>
    </>
  )
}

export default AddContact