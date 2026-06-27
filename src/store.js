export const initialStore = () => {
  return {
    contactos: [
      {
        id: 1,
        nombre: "Ana Pérez",
        numero: "0991234567"
      },
      {
        id: 2,
        nombre: "Carlos Gómez",
        numero: "0987654321"
      },
      {
        id: 3,
        nombre: "María López",
        numero: "0974561238"
      },
      {
        id: 4,
        nombre: "Juan Rodríguez",
        numero: "0968527410"
      },
      {
        id: 5,
        nombre: "Sofía Martínez",
        numero: "0953698741"
      }
    ]
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'add_contact':

      return {
        ...store,
        contactos: [...store.contactos, action.payload]
      }
    case "delete_contact":
      console.log("desde el store", action.payload)
      return {
        ...store,
        contactos: store.contactos.filter((contacto) => contacto.id !== action.payload)
      }
    default:
      throw Error('Unknown action.');
  }
}
