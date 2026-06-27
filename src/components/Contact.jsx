import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import useGlobalReducer from '../hooks/useGlobalReducer';


const Contact = () => {
  const params = useParams();
  const [contact, setContact] = useState({});

  const { store, dispatch } = useGlobalReducer();

  useEffect(()=>{
    const foundContact = store.contactos.find((contacto) => contacto.id === parseInt(params.contactId));
    setContact(foundContact);
  }, []);

  return (
    <div>Estas viendo al contacto {contact.nombre} con número de telefono {contact.numero}</div>
  )
}

export default Contact