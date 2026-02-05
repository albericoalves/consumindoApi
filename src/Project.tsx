import { useState } from "react"
import type { Cep } from "./types/Cep"
import api from "./services/api"

export function Project() {
    const[cep,setCep] = useState<string>("")
    const[endereco,setEndereco] = useState<Cep | null>(null)
    const[erro,setErro] = useState<string>("")
     
    async function buscarcep() {
        try{
        setErro("")
        const response = await api.get (`/${cep}/json`)
        setEndereco(response.data)
        }
        catch{
            setErro("Cep invalido. Digite novamente")
            setEndereco(null)
        }
    }

  return(
    <><div>
       
        <input
        value={cep}
        onChange={e => setCep(e.target.value)}
        placeholder="Digite um cep valido"
        />

        <button onClick={buscarcep}>Consultar</button>

        {erro && <p style={{color:"red"}}>{erro}</p>}

        {endereco && (

            <div>
                <p>Rua:{endereco.logradouro}</p>
                 <p>Bairro:{endereco.bairro}</p>
                  <p>Cidade:{endereco.localidade}</p>
                   <p>UF:{endereco.uf}</p>
            </div>
           
        )}
        
    </div></>
  )



}