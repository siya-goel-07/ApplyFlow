import { Children, createContext, useState } from "react";

const ApplicationContext = createContext();

 export const ApplicationProvider = ({children}) => {
    const[applications , setapplications] = useState([])

    return (
        <ApplicationContext.Provider value={{applications , setapplications}}>
          {children}

        </ApplicationContext.Provider >
    )
}

export default  ApplicationContext