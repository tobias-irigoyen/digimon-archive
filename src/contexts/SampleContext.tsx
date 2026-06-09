import { useContext, createContext } from "react";


// Variable que será disponibilizada para los componentes
const digimonsList: any[] = [
    { id: 1, name: "Agamon", level: "Fresh" },
    { id: 2, name: "Peromon", level: "In-Training" },
    { id: 3, name: "Akamon", level: "Rookie" },
    { id: 4, name: "Legamon", level: "Champion" }
];


// Contaexo
const DigimonsContext = createContext<any>([]);

// Provider con children como parámetro
export function DigimonsProvider ({ children }: { children: React.ReactNode }) {
    return (
// Provider que envuelve a los componentes hijos
        <DigimonsContext.Provider value={digimonsList}>
            {children}
        </DigimonsContext.Provider>
    )
}

// Custom Hook para usar el contexto
export function useDigimonsProvider () {
    const context = useContext(DigimonsContext)
    return context
}
